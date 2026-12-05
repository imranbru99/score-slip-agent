function cell(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function slipsCsv(
  rows: Array<{
    dayKey: string;
    subject: string;
    learnerName: string;
    correctCount: number;
    totalCount: number;
    percent: number;
    filedLine: string;
    filed: boolean;
    period: string;
    note: string;
    enteredBy?: { name: string; email: string } | null;
  }>,
) {
  const lines = [
    ["day", "subject", "learner", "correct", "total", "percent", "filed_line", "filed", "period", "note", "entered_by", "email"],
    ...rows.map((row) => [
      row.dayKey,
      row.subject,
      row.learnerName,
      String(row.correctCount),
      String(row.totalCount),
      row.filed ? String(row.percent) : "",
      row.filedLine,
      row.filed ? "yes" : "no",
      row.period,
      row.note,
      row.enteredBy?.name || "",
      row.enteredBy?.email || "",
    ]),
  ];
  return `${lines.map((line) => line.map(cell).join(",")).join("\n")}\n`;
}
