/**
 * Routes and company details shared by headers, footers and pages.
 */

/** Public origin, no trailing slash. Also update the sitemap line in public/robots.txt if it changes. */
export const SITE_URL = "https://sentiologic.com";

export const ROUTES = {
  home: "/",
  pos: "/pos/",
  pharmacy: "/pos/pharmacy/",
  manager: "/pos/manager-app/",
  work: "/work/vehicle-recovery-marketplace/",
  contact: "/contact/",
  demo: "/pos/demo/",
  privacy: "/privacy/",
  terms: "/terms/",
  posPrivacy: "/pos/privacy/",
  posTerms: "/pos/terms/",
} as const;

export const COMPANY = {
  legalName: "SentioLogic (Private) Limited",
  regNo: "PV 00381022",
  incorporation: "Incorporated in Sri Lanka under the Companies Act No. 7 of 2007",
  tagline: "Software, thoughtfully engineered.",
} as const;

/** Company page on LinkedIn (footer link and Organization `sameAs`) */
export const LINKEDIN_URL = "https://www.linkedin.com/company/sentiologic/";

/** Google reCAPTCHA v3 site key (contact and demo pages only; not valid on localhost) */
export const RECAPTCHA_SITE_KEY = "6LcWsJAsAAAAAEDbhLEDGfbNHrCn_fQNSNXaOdDN";
