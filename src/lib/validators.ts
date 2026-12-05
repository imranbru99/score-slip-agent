export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").replace(/\s+/g, " ").trim().slice(0, max);
}

export function cleanMultiline(value: FormDataEntryValue | null, max: number) {
  return String(value || "").replace(/\r\n/g, "\n").trim().slice(0, max);
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase().slice(0, 120);
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function cleanCount(value: FormDataEntryValue | null) {
  const raw = String(value ?? "").trim();
  if (!/^\d+$/.test(raw)) return null;
  const count = Number(raw);
  if (!Number.isSafeInteger(count)) return null;
  return count;
}

export function cleanDay(value: FormDataEntryValue | null) {
  const raw = String(value || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return "";
  const [year, month, day] = raw.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return "";
  return raw;
}

export function safeNextPath(value: string | undefined | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/desk";
  if (value.includes("//") || value.includes("://")) return "/desk";
  if (value.startsWith("/login") || value.startsWith("/register")) return "/desk";
  return value.slice(0, 200);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
