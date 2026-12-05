"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanCount, cleanMultiline, cleanText, slugify } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export async function savePost(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("blog.write");
  const id = String(formData.get("id") || "");
  const title = cleanText(formData.get("title"), 140);
  const excerpt = cleanText(formData.get("excerpt"), 280);
  const content = cleanMultiline(formData.get("content"), 12000);
  const authorName = cleanText(formData.get("authorName"), 80);
  const published = formData.get("published") === "on";
  const slugInput = slugify(cleanText(formData.get("slug"), 80) || title);

  if (title.length < 8) return { error: "Enter a title of at least a few words." };
  if (excerpt.length < 20) return { error: "Enter an excerpt that says what the essay covers." };
  if (content.length < 80) return { error: "Write the essay before publishing it." };
  if (!slugInput) return { error: "Enter a slug made of letters and numbers." };
  if (authorName.length < 2) return { error: "Enter the author name." };

  const clash = await prisma.blogPost.findFirst({ where: { slug: slugInput, NOT: id ? { id } : undefined } });
  if (clash) return { error: "That slug is already used." };

  if (id) {
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (!existing) return { error: "That essay is gone." };
    await prisma.blogPost.update({
      where: { id },
      data: {
        title,
        slug: slugInput,
        excerpt,
        content,
        authorName,
        published,
        publishedAt: published ? existing.publishedAt ?? new Date() : null,
      },
    });
    await writeAudit(actor.id, "blog.update", "BlogPost", id, `Updated ${title}.`);
    revalidatePath("/blog");
    revalidatePath(`/blog/${slugInput}`);
    revalidatePath("/admin/blog");
    redirect(`/admin/blog/${id}?saved=1`);
  }

  const created = await prisma.blogPost.create({
    data: {
      title,
      slug: slugInput,
      excerpt,
      content,
      authorName,
      published,
      publishedAt: published ? new Date() : null,
    },
  });
  await writeAudit(actor.id, "blog.create", "BlogPost", created.id, `Created ${title}.`);
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect(`/admin/blog/${created.id}?saved=1`);
}

export async function deletePost(formData: FormData) {
  const actor = await requirePermission("blog.write");
  const id = String(formData.get("id") || "");
  if (formData.get("confirm") !== "on") redirect(`/admin/blog/${id}?error=confirm`);
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) redirect("/admin/blog");
  await prisma.blogPost.delete({ where: { id } });
  await writeAudit(actor.id, "blog.delete", "BlogPost", id, `Removed ${existing.title}.`);
  revalidatePath("/blog");
  revalidatePath(`/blog/${existing.slug}`);
  redirect("/admin/blog?saved=1");
}

export async function saveQuote(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const role = cleanText(formData.get("role"), 80);
  const quote = cleanText(formData.get("quote"), 400);
  const published = formData.get("published") === "on";
  const sortOrder = cleanCount(formData.get("sortOrder")) ?? 0;
  if (name.length < 2 || role.length < 2 || quote.length < 12) redirect("/admin/quotes?error=quote");
  if (id) {
    await prisma.quote.update({ where: { id }, data: { name, role, quote, published, sortOrder } });
    await writeAudit(actor.id, "quote.update", "Quote", id, `Updated the quote from ${name}.`);
  } else {
    const created = await prisma.quote.create({ data: { name, role, quote, published, sortOrder } });
    await writeAudit(actor.id, "quote.create", "Quote", created.id, `Added a quote from ${name}.`);
  }
  revalidatePath("/");
  revalidatePath("/admin/quotes");
  redirect("/admin/quotes?saved=1");
}

export async function savePlan(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const priceText = cleanText(formData.get("priceText"), 40);
  const period = cleanText(formData.get("period"), 40);
  const description = cleanText(formData.get("description"), 280);
  const features = cleanMultiline(formData.get("features"), 800);
  const highlighted = formData.get("highlighted") === "on";
  const active = formData.get("active") === "on";
  const sortOrder = cleanCount(formData.get("sortOrder")) ?? 0;
  const slug = slugify(name);
  if (name.length < 2 || !slug || priceText.length < 1 || description.length < 12) {
    redirect("/admin/pricing?error=plan");
  }
  const data = { name, slug, priceText, period, description, features, highlighted, active, sortOrder };
  if (id) {
    const clash = await prisma.pricingPlan.findFirst({ where: { slug, NOT: { id } } });
    if (clash) redirect("/admin/pricing?error=slug");
    await prisma.pricingPlan.update({ where: { id }, data });
    await writeAudit(actor.id, "plan.update", "PricingPlan", id, `Updated ${name}.`);
  } else {
    const clash = await prisma.pricingPlan.findUnique({ where: { slug } });
    if (clash) redirect("/admin/pricing?error=slug");
    const created = await prisma.pricingPlan.create({ data });
    await writeAudit(actor.id, "plan.create", "PricingPlan", created.id, `Added ${name}.`);
  }
  revalidatePath("/pricing");
  revalidatePath("/");
  revalidatePath("/admin/pricing");
  redirect("/admin/pricing?saved=1");
}

export async function saveStamp(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const label = cleanText(formData.get("label"), 40).toUpperCase();
  const phrase = cleanText(formData.get("phrase"), 180);
  const active = formData.get("active") === "on";
  const sortOrder = cleanCount(formData.get("sortOrder")) ?? 0;
  if (label.length < 3 || phrase.length < 8) redirect("/admin/stamps?error=stamp");
  if (id) {
    await prisma.stamp.update({ where: { id }, data: { label, phrase, active, sortOrder } });
    await writeAudit(actor.id, "stamp.update", "Stamp", id, `Updated stamp ${label}.`);
  } else {
    const created = await prisma.stamp.create({ data: { label, phrase, active, sortOrder } });
    await writeAudit(actor.id, "stamp.create", "Stamp", created.id, `Added stamp ${label}.`);
  }
  revalidatePath("/stamps");
  revalidatePath("/admin/stamps");
  redirect("/admin/stamps?saved=1");
}
