"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { heldOnFromKey } from "@/lib/dates";
import { prisma } from "@/lib/db";
import { enqueueScorePct, processDueJobs } from "@/lib/jobs";
import { scoreLine } from "@/lib/line";
import { can } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanCount, cleanDay, cleanText } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refreshSlips() {
  revalidatePath("/");
  revalidatePath("/desk");
  revalidatePath("/desk/slips");
  revalidatePath("/desk/folder");
  revalidatePath("/desk/calendar");
  revalidatePath("/admin");
  revalidatePath("/admin/slips");
  revalidatePath("/admin/filings");
  revalidatePath("/admin/charts");
}

export async function saveSlip(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!can(actor, "slips.write.all")) redirect("/forbidden");

  const id = String(formData.get("id") || "");
  const subject = cleanText(formData.get("subject"), 80);
  const learnerName = cleanText(formData.get("learnerName"), 80);
  const day = cleanDay(formData.get("dayKey"));
  const period = cleanText(formData.get("period"), 60) || "Morning paper";
  const note = cleanText(formData.get("note"), 400);
  const correct = cleanCount(formData.get("correctCount"));
  const total = cleanCount(formData.get("totalCount"));
  const returnTo = String(formData.get("returnTo") || "desk") === "admin" ? "admin" : "desk";
  const base = returnTo === "admin" ? "/admin/slips" : "/desk/slips";

  if (subject.length < 2 || !/[A-Za-z]/.test(subject)) return { error: "Enter the subject, such as Reading." };
  if (learnerName.length < 2 || !/[A-Za-z]/.test(learnerName)) {
    return { error: "Enter the learner name as text. There is no child login." };
  }
  if (!day) return { error: "Choose the day the paper was taken." };
  if (correct === null || total === null || scoreLine(correct, total) === null) {
    return { error: "Enter a correct count from 0 up to the total, and a total from 1 to 500." };
  }

  const cleared = {
    subject,
    learnerName,
    dayKey: day,
    takenOn: heldOnFromKey(day),
    period,
    note,
    correctCount: correct,
    totalCount: total,
    percent: 0,
    filedLine: "",
    filed: false,
    filedAt: null,
  };

  if (id) {
    const existing = await prisma.scoreSlip.findUnique({ where: { id } });
    if (!existing) return { error: "That slip is no longer in the folder." };
    await prisma.scoreSlip.update({
      where: { id },
      data: { ...cleared, enteredById: existing.enteredById ?? actor.id },
    });
    await enqueueScorePct(actor.id);
    await processDueJobs();
    await writeAudit(actor.id, "slip.update", "ScoreSlip", id, `${subject} for ${learnerName}: ${correct} of ${total}.`);
    refreshSlips();
    redirect(`${base}/${id}?saved=1`);
  }

  const created = await prisma.scoreSlip.create({
    data: { ...cleared, enteredById: actor.id },
  });
  await enqueueScorePct(actor.id);
  await processDueJobs();
  await writeAudit(actor.id, "slip.create", "ScoreSlip", created.id, `${subject} for ${learnerName}: ${correct} of ${total}.`);
  refreshSlips();
  redirect(`${base}/${created.id}?saved=1`);
}

export async function deleteSlip(formData: FormData) {
  const actor = await requireUser();
  if (!can(actor, "slips.write.all")) redirect("/forbidden");
  const id = String(formData.get("id") || "");
  const returnTo = String(formData.get("returnTo") || "desk") === "admin" ? "admin" : "desk";
  const base = returnTo === "admin" ? "/admin/slips" : "/desk/slips";
  if (formData.get("confirm") !== "on") redirect(`${base}/${id}?error=confirm`);
  const existing = await prisma.scoreSlip.findUnique({ where: { id } });
  if (!existing) redirect(base);
  await prisma.scoreSlip.delete({ where: { id } });
  await writeAudit(actor.id, "slip.delete", "ScoreSlip", id, `Removed ${existing.subject} for ${existing.learnerName}.`);
  refreshSlips();
  redirect(`${base}?saved=1`);
}
