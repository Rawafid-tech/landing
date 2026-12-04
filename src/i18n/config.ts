import type { Locale } from "./types";

export const defaultLocale: Locale = "ar";
export const locales: Locale[] = ["ar", "en"];

export const localeConfig: Record<
  Locale,
  { dir: "rtl" | "ltr"; htmlLang: string; path: string }
> = {
  ar: { dir: "rtl", htmlLang: "ar", path: "/" },
  en: { dir: "ltr", htmlLang: "en", path: "/en/" },
};

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

export function getLocalePath(locale: Locale): string {
  return localeConfig[locale].path;
}

/** A page's path in a locale: no page is the home page; "privacy" is /privacy/ or /en/privacy/. */
export function getPagePath(locale: Locale, page = ""): string {
  const base = localeConfig[locale].path;
  return page ? `${base}${page}/` : base;
}
