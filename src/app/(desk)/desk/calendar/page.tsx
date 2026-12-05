import Link from "next/link";
import { calendarMonth, daysInMonth, WEEKDAYS, weekdayOffset, dayKey } from "@/lib/dates";
import { listSlips, slipScope } from "@/lib/slips";
import { requireUser } from "@/server/session";

export default async function CalendarPage() {
  const user = await requireUser();
  const month = calendarMonth();
  const slips = await listSlips({ ...slipScope(user), dayKey: { startsWith: `${month.key}-` } });
  const offset = weekdayOffset(month.year, month.month);
  const dim = daysInMonth(month.year, month.month);
  const cells: Array<{ day: number | null; key: string }> = [];
  for (let i = 0; i < offset; i += 1) cells.push({ day: null, key: `blank-${i}` });
  for (let day = 1; day <= dim; day += 1) cells.push({ day, key: dayKey(month.year, month.month, day) });

  return (
    <div>
      <p className="kicker">Calendar</p>
      <h1>{month.label}</h1>
      <p>Slips in this view sit on the day the paper was taken.</p>
      <div className="cal" aria-hidden="true">
        {WEEKDAYS.map((label) => <div key={label} className="cal-head">{label}</div>)}
      </div>
      <div className="cal">
        {cells.map((cell) => {
          const daySlips = cell.day ? slips.filter((slip) => slip.dayKey === cell.key) : [];
          return (
            <div key={cell.key} className="cal-cell">
              <strong>{cell.day || ""}</strong>
              {daySlips.map((slip) => (
                <div key={slip.id}><Link href={`/desk/slips/${slip.id}`}>{slip.subject}</Link></div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
