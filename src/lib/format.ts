const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Formats a calendar date (YYYY-MM-DD) in the reader's language, e.g. "2026年8月26日". */
export function formatDate(isoDate: string, lang: string): string {
  if (!ISO_DATE.test(isoDate))
    throw new Error(`Expected YYYY-MM-DD, got "${isoDate}"`);
  // A date-only ISO string is parsed as UTC midnight; format in UTC so the day never shifts.
  return new Intl.DateTimeFormat(lang, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(isoDate));
}
