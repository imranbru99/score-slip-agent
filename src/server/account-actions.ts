"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const title = cleanText(formData.get("title"), 80);
  const learnerName = cleanText(formData.get("learnerName"), 80);
  const roomLabel = cleanText(formData.get("roomLabel"), 80) || "Harbor Room";
  const notifyOnFile = formData.get("notifyOnFile") === "on";
  const password = String(formData.get("password") || "");

  if (name.length < 2) return { error: "Enter your name." };
  if (actor.role === "USER" && (learnerName.length < 2 || !/[A-Za-z]/.test(learnerName))) {
    return { error: "A parent folder keeps one learner name, stored as text." };
  }
  if (learnerName && !/[A-Za-z]/.test(learnerName)) return { error: "The learner name needs a letter." };
  if (password && (password.length < 8 || password.length > 72)) {
    return { error: "A new password must be 8 to 72 characters." };
  }

  await prisma.user.update({
    where: { id: actor.id },
    data: {
      name,
      phone,
      title,
      learnerName,
      roomLabel,
      notifyOnFile,
      ...(password ? { passwordHash: await bcrypt.hash(password, 10) } : {}),
    },
  });
  await writeAudit(actor.id, "profile.update", "User", actor.id, `Updated the profile for ${actor.email}.`);
  revalidatePath("/desk");
  revalidatePath("/desk/profile");
  revalidatePath("/desk/folder");
  redirect("/desk/profile?saved=1");
}

export async function markNoticeRead(formData: FormData) {
  const actor = await requireUser();
  const id = String(formData.get("id") || "");
  if (id === "all") {
    await prisma.notification.updateMany({ where: { userId: actor.id, read: false }, data: { read: true } });
  } else {
    await prisma.notification.updateMany({ where: { id, userId: actor.id }, data: { read: true } });
  }
  revalidatePath("/desk/notices");
  revalidatePath("/desk");
  redirect("/desk/notices?saved=1");
}
