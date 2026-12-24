/**
 * A YYYY-MM-DD day as the text pages show it: `October 7, 2026`. The day is
 * the same in any time zone.
 */
export const formatDay = (day: string) =>
  new Date(day).toLocaleDateString('en-US', {
    dateStyle: 'long',
    timeZone: 'UTC',
  });
