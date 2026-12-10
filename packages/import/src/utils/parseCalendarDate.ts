import { isValid, parseISO } from "date-fns";

/**
 * Parses a date without a time, such as a due date, as that day in the time zone of the machine running the import.
 *
 * `new Date("2026-03-05")` reads an ISO date as midnight UTC, which is still the day before in time zones behind UTC,
 * so the day would change when the date is formatted again.
 *
 * @returns The date, or undefined when the value is empty or not a date
 */
export const parseCalendarDate = (value?: string): Date | undefined => {
  const trimmed = value?.trim();
  if (!trimmed) {
    return undefined;
  }

  const date = /^\d{4}-\d{2}-\d{2}$/.test(trimmed) ? parseISO(trimmed) : new Date(trimmed);
  return isValid(date) ? date : undefined;
};
