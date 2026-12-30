import type { Localized } from "../i18n/strings";

/** Contact details, shared by Contact and Footer. */
export const EMAIL = "bounpheang088@gmail.com";
export const GITHUB_URL = "https://github.com/Bounpheang05";
export const WHATSAPP_NUMBER = "8562092942017"; // digits only, for wa.me links
export const WHATSAPP_DISPLAY = "+856 20 9294 2017";

/*
 * Ready but hidden. Each item appears on the site only once it is filled in.
 */

/**
 * CV file name inside `public/`, e.g. "cv.pdf". Shows a "Download CV" button in the intro.
 * Keep `null` until the PDF exists.
 */
export const CV_FILE: string | null = null;

/** Full LinkedIn profile URL. Shows in Contact and the footer. */
export const LINKEDIN_URL: string | null = null;

export type Testimonial = {
  quote: Localized;
  /** Person's real name, used with their permission. */
  name: string;
  /** e.g. { en: "Team lead, LaiLao AppZap", lo: "..." } */
  role: Localized;
};

/** A real quote, with permission. Shows under Experience. */
export const TESTIMONIAL: Testimonial | null = null;
