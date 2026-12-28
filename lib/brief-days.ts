// Dates in the brief form. A date is kept as text, like 2027-01-15.
import { KINDS, type Plan } from './brief-fields';

export const fromToday = (days: number) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};
export const after = (start: string, days: number) => {
  const [y, m, d] = start.split('-').map(Number);
  return new Date(y, m - 1, d + days);
};
export const say = (d: Date, how: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long', year: 'numeric' }) => d.toLocaleDateString('en-GB', how);

// The sentence that tells the client when the work runs, or '' while something is still open.
export const when = (start = '', plan?: Plan, kind?: string) => {
  if (!/^\d{4}-\d\d-\d\d$/.test(start)) return '';
  if (plan === 'month') return `I run your page from ${say(after(start, 0))} to ${say(after(start, 29))}.`;
  if (plan !== 'one' || !kind) return '';
  const { days } = KINDS[kind];
  if (days === undefined) return 'I’ll confirm the delivery date with you.';
  return days ? `Ready by ${say(after(start, days))}.` : `Ready the same day, ${say(after(start, 0))}.`;
};
