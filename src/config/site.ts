/**
 * Single source of truth for URLs and contact details used across the landing page.
 * Leave a value empty ("") to hide whatever depends on it instead of shipping a placeholder.
 */

/** Public URL of this landing site (canonical, hreflang, sitemap, structured data). Also update astro.config.mjs and public/robots.txt. */
export const SITE_URL = "https://rawafid.site";

/** Rawafid web app. */
export const APP_URL = "https://app.rawafid.site";
export const SIGNUP_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;

export const CONTACT = {
  email: "rawafid.ere@gmail.com",
  /** Display format, e.g. "+20 100 123 4567". */
  phone: "+201206001955",
  /** Any format, e.g. "+20 100 123 4567"; normalized to digits for wa.me links. */
  whatsapp: "+201206001955",
  /** Calendly or similar booking link for demos. */
  demoUrl: "",
  /** Where people send questions and requests about their personal data (privacy policy). */
  privacyEmail: "rawafid.ere@gmail.com",
} as const;

export const SOCIAL_LINKS: Partial<Record<"linkedin" | "facebook" | "x" | "instagram" | "tiktok", string>> = {
  facebook: "https://www.facebook.com/",
  instagram: "https://www.instagram.com/",
  tiktok: "https://www.tiktok.com/",
  linkedin: "https://www.linkedin.com/",
};

/** WhatsApp number as wa.me expects it: digits only, no "+". */
export const WHATSAPP_DIGITS = CONTACT.whatsapp.replace(/\D/g, "");
export const WHATSAPP_URL = WHATSAPP_DIGITS ? `https://wa.me/${WHATSAPP_DIGITS}` : "";

/** Where "talk to us" CTAs go: demo booking → WhatsApp → email. */
export function getContactHref(): string {
  if (CONTACT.demoUrl) return CONTACT.demoUrl;
  if (WHATSAPP_URL) return WHATSAPP_URL;
  return `mailto:${CONTACT.email}`;
}
