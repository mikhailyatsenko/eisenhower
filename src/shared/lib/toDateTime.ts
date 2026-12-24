/**
 * A YYYY-MM-DD day for structured data, where search asks for a time and a
 * time zone too
 */
export const toDateTime = (day: string) => `${day}T00:00:00Z`;
