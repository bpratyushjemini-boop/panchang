import { parseISO, format } from "date-fns";

/**
 * Formats a Gregorian date into a readable string.
 */
export function formatGregorianDate(date: Date, pattern = "MMM dd, yyyy"): string {
  return format(date, pattern);
}

/**
 * Calculates the difference in days between two dates.
 */
export function getDaysDifference(d1: Date, d2: Date): number {
  const diffTime = d1.getTime() - d2.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Converts a Date object to YYYY-MM-DD local format string.
 */
export function toLocalDateString(date: Date): string {
  const y = date.getFullYear();
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const d = date.getDate().toString().padStart(2, "0");
  return `${y}-${m}-${d}`;
}
