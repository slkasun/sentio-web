import { LINKEDIN_URL, SITE_URL as SITE } from "./site";

/**
 * Shared JSON-LD nodes. Pages pass a list of nodes to their layout; Seo.astro emits them as one
 * @graph, and nodes link to each other through stable @ids (organization, website, pages).
 */
const ORG_ID = `${SITE}/#organization`;
const WEBSITE_ID = `${SITE}/#website`;
const LANGUAGES = ["en", "si", "ta"];

export const organization = {
  "@type": "Organization",
  "@id": ORG_ID,
  name: "sentioLogic",
  legalName: "SentioLogic (Private) Limited",
  url: `${SITE}/`,
  // Full wordmark (dark text, for the light backgrounds Google shows logos on)
  logo: { "@type": "ImageObject", url: `${SITE}/assets/logo-primary.png`, width: 2025, height: 500 },
  image: `${SITE}/assets/og-image.png`,
  slogan: "Software, thoughtfully engineered.",
  sameAs: [LINKEDIN_URL],
  email: "contact@sentiologic.site",
  identifier: { "@type": "PropertyValue", propertyID: "Sri Lanka Company Registration No.", value: "PV 00381022" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "313, Main Road, Attidiya",
    addressLocality: "Dehiwala",
    addressRegion: "Western Province",
    postalCode: "10350",
    addressCountry: "LK",
  },
  contactPoint: [
    { "@type": "ContactPoint", contactType: "sales", email: "contact@sentiologic.site", availableLanguage: LANGUAGES },
    { "@type": "ContactPoint", contactType: "customer support", email: "support@sentiologic.site", availableLanguage: LANGUAGES },
  ],
  brand: { "@type": "Brand", name: "Sentio POS" },
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: "sentioLogic",
  alternateName: ["SentioLogic", "sentioLogic Software"],
  publisher: { "@id": ORG_ID },
  inLanguage: "en",
};

/** A page node (WebPage, ContactPage, …) linked to the website and organisation. */
export function webPage(path: string, name: string, description: string, type = "WebPage", extra: Record<string, unknown> = {}) {
  return {
    "@type": type,
    "@id": `${SITE}${path}#webpage`,
    url: `${SITE}${path}`,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
    ...extra,
  };
}

/** Breadcrumbs; the home page is always the first crumb. */
export function breadcrumbs(path: string, items: { name: string; path: string }[]) {
  const all = [{ name: "sentioLogic", path: "/" }, ...items];
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE}${path}#breadcrumb`,
    itemListElement: all.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE}${item.path}`,
    })),
  };
}

/*
 * The products are subscriptions, described as Service. Google's SoftwareApplication rich result
 * requires a price and a rating or review; pricing is on request and there are no published reviews,
 * so that type always fails validation. Switch back only when both are real and shown on the page.
 */
export const POS_SOFTWARE_ID = `${SITE}/pos/#software`;

export const posSoftware = {
  "@type": "Service",
  "@id": POS_SOFTWARE_ID,
  name: "Sentio POS",
  serviceType: "Restaurant POS and management system",
  url: `${SITE}/pos/`,
  image: `${SITE}/assets/og-image-pos.png`,
  description:
    "End-to-end restaurant POS and management system with a POS Terminal, Web Admin Portal, inventory, recipe costing and payroll with EPF, ETF and APIT.",
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "Sri Lanka" },
};

export const PHARMACY_SOFTWARE_ID = `${SITE}/pos/pharmacy/#software`;

export const pharmacySoftware = {
  "@type": "Service",
  "@id": PHARMACY_SOFTWARE_ID,
  name: "Sentio POS for Pharmacies",
  serviceType: "Pharmacy POS and management system",
  url: `${SITE}/pos/pharmacy/`,
  image: `${SITE}/assets/og-image-pos.png`,
  description:
    "The retail edition of Sentio POS for pharmacies: barcode billing, batch and expiry tracking, generic and brand name search, prescriptions and supplier returns, with the Web Admin Portal, payroll and Sentio Manager.",
  isRelatedTo: { "@id": POS_SOFTWARE_ID },
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "Sri Lanka" },
};

export function faqPage(path: string, items: { q: string; a: string }[]) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE}${path}#faq`,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** `dates` are ISO dates (YYYY-MM-DD); bump `modified` whenever the article content changes. */
export function article(
  path: string,
  headline: string,
  description: string,
  image: string,
  about: string[],
  dates: { published: string; modified: string },
) {
  return {
    "@type": "Article",
    "@id": `${SITE}${path}#article`,
    headline,
    description,
    image: `${SITE}${image}`,
    url: `${SITE}${path}`,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about,
    datePublished: dates.published,
    dateModified: dates.modified,
    inLanguage: "en",
  };
}
