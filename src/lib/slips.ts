import type { Prisma } from "@prisma/client";
import { prisma } from "./db";
import type { SessionUser } from "./types";

const slipInclude = { enteredBy: { select: { name: true, email: true } } } satisfies Prisma.ScoreSlipInclude;

export function slipScope(user: Pick<SessionUser, "role" | "learnerName">): Prisma.ScoreSlipWhereInput {
  if (user.role !== "USER") return {};
  if (!user.learnerName.trim()) return { id: "no-learner-name-on-account" };
  return { learnerName: user.learnerName };
}

export async function listSlips(where: Prisma.ScoreSlipWhereInput = {}) {
  return prisma.scoreSlip.findMany({
    where,
    include: slipInclude,
    orderBy: [{ dayKey: "desc" }, { subject: "asc" }],
  });
}

export async function getSlip(id: string) {
  return prisma.scoreSlip.findUnique({ where: { id }, include: slipInclude });
}

export async function learnerNames() {
  const rows = await prisma.user.findMany({
    where: { learnerName: { not: "" }, active: true },
    select: { learnerName: true },
    orderBy: { learnerName: "asc" },
  });
  return Array.from(new Set(rows.map((row) => row.learnerName)));
}
