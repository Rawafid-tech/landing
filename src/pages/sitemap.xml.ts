import type { APIRoute } from "astro";
import { getPagePath, localeConfig, locales, type Locale } from "../i18n";
import { SITE_URL } from "../config/site";

/** Pages that exist in every language: "" is the home page. */
const PAGES = ["", "privacy", "terms"];

// Each page exists in both locales, so every <url> lists every language alternate of that page.
export const GET: APIRoute = ({ site }) => {
  const base = site ?? SITE_URL;
  const href = (locale: Locale, page: string) => new URL(getPagePath(locale, page), base).href;

  const urls = PAGES.flatMap((page) => {
    const alternates = [
      ...locales.map(
        (locale) =>
          `    <xhtml:link rel="alternate" hreflang="${localeConfig[locale].htmlLang}" href="${href(locale, page)}"/>`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${href("ar", page)}"/>`,
    ].join("\n");
    return locales.map((locale) => `  <url>\n    <loc>${href(locale, page)}</loc>\n${alternates}\n  </url>`);
  }).join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
