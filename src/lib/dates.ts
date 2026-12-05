const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function pad(value: number) {
  return String(value).padStart(2, "0");
}

export function dayKey(year: number, month: number, day: number) {
  return `${year}-${pad(month)}-${pad(day)}`;
}

export function todayKey(now = new Date()) {
  return dayKey(now.getFullYear(), now.getMonth() + 1, now.getDate());
}

export function calendarMonth(date = new Date()) {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const key = `${year}-${pad(month)}`;
  return { year, month, key, label: `${MONTHS[month - 1]} ${year}` };
}

export function heldOnFromKey(value: string) {
  return new Date(`${value}T12:00:00.000Z`);
}

export function formatDay(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function formatWhen(value: Date) {
  return value.toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" });
}

export function distinctMonthDays(count: number, now = new Date()) {
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const today = now.getDate();
  const dim = new Date(year, month, 0).getDate();
  const picked: number[] = [];
  for (let day = today; day >= 1 && picked.length < count; day -= 1) picked.push(day);
  for (let day = today + 1; day <= dim && picked.length < count; day += 1) picked.push(day);
  if (picked.length < count) throw new Error("This month does not have enough days for the sample slips.");
  return picked.map((day) => dayKey(year, month, day));
}

export function daysInMonth(year: number, month: number) {
  return new Date(year, month, 0).getDate();
}

export function weekdayOffset(year: number, month: number) {
  return new Date(year, month - 1, 1).getDay();
}

export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
