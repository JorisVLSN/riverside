export const locales = ["en", "nl", "fr", "de", "hr"] as const;
export type Locale = typeof locales[number];
export const defaultLocale: Locale = "en";
