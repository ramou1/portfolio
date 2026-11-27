export type Locale = "pt" | "en";

export const LOCALE_COOKIE = "locale";

export type Copy = {
  pt: string;
  en: string;
};

export function detectLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return "pt";

  const parts = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, quality] = part.trim().split(";q=");
      const parsed = quality ? Number(quality) : 1;
      return {
        tag: tag.toLowerCase(),
        quality: Number.isFinite(parsed) ? parsed : 0,
      };
    })
    .sort((a, b) => b.quality - a.quality);

  for (const part of parts) {
    if (part.tag.startsWith("en")) return "en";
    if (part.tag.startsWith("pt")) return "pt";
  }

  return "pt";
}

export function readCopy(copy: Copy, locale: Locale) {
  return copy[locale];
}

export function searchableCopy(copy: Copy) {
  return `${copy.pt} ${copy.en}`.toLowerCase();
}
