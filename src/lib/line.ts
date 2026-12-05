export function scorePercent(correct: number, total: number) {
  if (!Number.isInteger(correct) || !Number.isInteger(total)) return null;
  if (total < 1 || total > 500) return null;
  if (correct < 0 || correct > total) return null;
  return Math.round((correct / total) * 100);
}

export function scoreLine(correct: number, total: number) {
  const percent = scorePercent(correct, total);
  if (percent === null) return null;
  return `${correct} of ${total}, ${percent} percent.`;
}
