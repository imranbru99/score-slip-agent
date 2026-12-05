import type { Metadata } from "next";
import { BLURB, PRODUCT } from "./copy";

export function pageMeta(title: string, description: string): Metadata {
  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export const rootDescription = BLURB;

export function appUrl() {
  return process.env.APP_URL || "http://localhost:3000";
}

export function productTitle(company = PRODUCT) {
  return `${company} · Manila score slips`;
}
