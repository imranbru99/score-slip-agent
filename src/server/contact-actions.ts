"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanMultiline, cleanText, validEmail } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = cleanText(formData.get("name"), 80);
  const email = cleanEmail(formData.get("email"));
  const subject = cleanText(formData.get("subject"), 120);
  const message = cleanMultiline(formData.get("message"), 2000);
  if (name.length < 2) return { error: "Enter your name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };
  if (subject.length < 3) return { error: "Enter a subject." };
  if (message.length < 12) return { error: "Write a short note so the desk knows what you need." };
  await prisma.contactMessage.create({ data: { name, email, subject, message } });
  revalidatePath("/admin/messages");
  redirect("/contact?saved=1");
}

export async function markMessage(formData: FormData) {
  const actor = await requirePermission("messages.read");
  const id = String(formData.get("id") || "");
  const handled = formData.get("handled") === "on";
  const existing = await prisma.contactMessage.findUnique({ where: { id } });
  if (!existing) redirect("/admin/messages");
  await prisma.contactMessage.update({ where: { id }, data: { handled } });
  await writeAudit(actor.id, "message.update", "ContactMessage", id, `${handled ? "Handled" : "Reopened"} ${existing.subject}.`);
  revalidatePath("/admin/messages");
  revalidatePath(`/admin/messages/${id}`);
  redirect(`/admin/messages/${id}?saved=1`);
}
