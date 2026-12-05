import Link from "next/link";
import { formatDay } from "@/lib/dates";
import type { SlipRow } from "@/lib/types";

export function SlipTable({ slips, base }: { slips: SlipRow[]; base: string }) {
  if (!slips.length) {
    return <p className="note-wait">No slips are in this view yet.</p>;
  }
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Day</th>
            <th>Subject</th>
            <th>Learner</th>
            <th>Filed line</th>
          </tr>
        </thead>
        <tbody>
          {slips.map((slip) => (
            <tr key={slip.id}>
              <td>{formatDay(slip.dayKey)}</td>
              <td><Link href={`${base}/${slip.id}`}>{slip.subject}</Link></td>
              <td>{slip.learnerName}</td>
              <td>{slip.filed ? slip.filedLine : "Waiting for SCORE_PCT"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function toSlipRow(slip: {
  id: string;
  learnerName: string;
  subject: string;
  correctCount: number;
  totalCount: number;
  percent: number;
  filedLine: string;
  filed: boolean;
  dayKey: string;
  period: string;
  note: string;
  enteredBy?: { name: string; email: string } | null;
}): SlipRow {
  return {
    id: slip.id,
    learnerName: slip.learnerName,
    subject: slip.subject,
    correctCount: slip.correctCount,
    totalCount: slip.totalCount,
    percent: slip.percent,
    filedLine: slip.filedLine,
    filed: slip.filed,
    dayKey: slip.dayKey,
    period: slip.period,
    note: slip.note,
    enteredBy: slip.enteredBy,
  };
}
