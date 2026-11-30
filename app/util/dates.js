import dayjs from 'dayjs';

/**
 * Formats a date, returning `fallback` when the value is missing or invalid.
 * (dayjs(...).format() returns the string "Invalid Date" rather than null,
 * so `?? fallback` after it never takes effect.)
 */
export function formatDate(value, format, fallback = '') {
  if (value == null) return fallback;
  const date = dayjs(value);
  return date.isValid() ? date.format(format) : fallback;
}
