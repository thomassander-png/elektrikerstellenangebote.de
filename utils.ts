export function parseSalaryRange(range: string): { min: number; max: number } | null {
  const numbers = range.match(/\d{1,3}(?:\.\d{3})*/g);
  if (!numbers || numbers.length === 0) return null;
  const parsed = numbers.map(n => parseInt(n.replace(/\./g, ''), 10));
  const min = Math.min(...parsed);
  const max = parsed.length > 1 ? Math.max(...parsed) : min;
  return { min, max };
}

export function addDaysISO(isoDate: string, days: number): string {
  const date = new Date(isoDate);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}
