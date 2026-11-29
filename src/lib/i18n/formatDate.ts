import type { Language } from "@/lib/i18n/Language";

// A calendar date (YYYY-MM-DD) written out in the language: "November 29, 2026", "29 de noviembre
// de 2026". In UTC, so the day is the same wherever the page is rendered.
export function formatDate(date: string, language: Language): string {
  return new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" }).format(
    new Date(date),
  );
}
