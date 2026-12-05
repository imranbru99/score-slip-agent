import { writeAudit } from "./audit";
import { prisma } from "./db";
import { scoreLine, scorePercent } from "./line";
import { scoreEnabled } from "./settings";

export async function fileScorePct(actorId: string | null) {
  if (!(await scoreEnabled())) {
    const detail = "Skipped SCORE_PCT because scoreEnabled is off. Filed lines were left unchanged.";
    await writeAudit(actorId, "score.skip", "ScoreSlip", null, detail);
    return detail;
  }

  const slips = await prisma.scoreSlip.findMany({ orderBy: [{ dayKey: "asc" }, { subject: "asc" }] });
  const lines: string[] = [];
  let changed = 0;

  for (const slip of slips) {
    const percent = scorePercent(slip.correctCount, slip.totalCount);
    const line = scoreLine(slip.correctCount, slip.totalCount);
    if (percent === null || !line) continue;
    const same = slip.filed && slip.filedLine === line && slip.percent === percent;
    if (!same) {
      await prisma.scoreSlip.update({
        where: { id: slip.id },
        data: { percent, filedLine: line, filed: true, filedAt: new Date() },
      });
      changed += 1;
    }
    lines.push(`${slip.subject} for ${slip.learnerName}: ${line}`);
  }

  const detail = lines.length
    ? `SCORE_PCT filed ${lines.length} ${lines.length === 1 ? "slip" : "slips"}. ${lines.join(" ")}`
    : "SCORE_PCT found no slips to file.";
  await writeAudit(actorId, "score.file", "ScoreSlip", null, detail);

  if (changed > 0) {
    const readers = await prisma.user.findMany({
      where: { notifyOnFile: true, active: true },
      select: { id: true },
    });
    if (readers.length) {
      await prisma.notification.createMany({
        data: readers.map((reader) => ({
          userId: reader.id,
          title: "Score lines filed",
          body: detail.slice(0, 500),
        })),
      });
    }
  }

  return detail;
}

export async function enqueueScorePct(createdById: string | null) {
  const pending = await prisma.job.findFirst({ where: { type: "SCORE_PCT", status: "pending" } });
  if (pending) return pending;
  return prisma.job.create({
    data: {
      type: "SCORE_PCT",
      payload: JSON.stringify({ scope: "all-slips" }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

async function runJob(type: string, actorId: string | null) {
  if (type !== "SCORE_PCT") {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  return fileScorePct(actorId);
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
