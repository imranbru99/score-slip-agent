import { PRODUCT } from "./copy";
import { prisma } from "./db";
import type { Brand } from "./types";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function scoreEnabled() {
  return (await getSetting("scoreEnabled", "true")) === "true";
}

export async function publicBrand(): Promise<Brand> {
  const [companyName, supportEmail, deskName, roomName, filingOn] = await Promise.all([
    getSetting("companyName", PRODUCT),
    getSetting("supportEmail", "hello@scoreslip.test"),
    getSetting("deskName", "Harbor desk"),
    getSetting("roomName", "Harbor Room"),
    scoreEnabled(),
  ]);
  return { companyName, supportEmail, deskName, roomName, scoreEnabled: filingOn };
}

export async function loadBrand(): Promise<Brand> {
  try {
    return await publicBrand();
  } catch {
    return {
      companyName: PRODUCT,
      supportEmail: "hello@scoreslip.test",
      deskName: "Harbor desk",
      roomName: "Harbor Room",
      scoreEnabled: true,
    };
  }
}
