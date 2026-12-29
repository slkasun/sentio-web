# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Corporate website for **sentioLogic**, a software engineering company, plus the product sites for **Sentio POS** (restaurants), **Sentio POS for Pharmacies** (coming soon) and the **Sentio Manager** app (live). Built with **Astro** as a fully static, pre-rendered site (no client framework; only small vanilla scripts).

## Architecture

- `src/pages/` — one file per URL (`trailingSlash: "always"`):
  - `index.astro` — company home (hero orbit, stats, three animated product cards: Sentio POS, Sentio Manager, Pharmacy POS; Services, Industries, About, Process, customer logo carousel, CTA)
  - `contact/index.astro` and `pos/demo/index.astro` — the shared `EnquiryForm` (Formspree + reCAPTCHA); `/pos/demo/` pre-selects the Sentio POS demo topic (as does the older `/contact/?topic=pos-demo`)
  - `pos/index.astro` — Sentio POS product page (edition switch, customers `#clients`, animated terminal / payment / Web Admin Portal / operations mock-ups, Sentio Manager, integrations, plans `#pricing` from `PLANS`, FAQ)
  - `pos/pharmacy/index.astro` — Sentio POS for Pharmacies (coming soon): live counter, features, Expiring soon board (`#expiry`), same-core cards (`#core`), customers (`#clients`); uses `SiteLayout nav="pharmacy"` and `pharmacy.css`
  - `pos/manager-app/index.astro` — Sentio Manager (live) mobile app page
  - `work/vehicle-recovery-marketplace/index.astro` — anonymised case study ("Work" in the nav)
  - `privacy/`, `terms/` — company Privacy Policy and Terms of Use; `pos/privacy/`, `pos/terms/` — Sentio POS legal. All rendered from `src/content/legal/*.md`
  - `sitemap.xml.ts` — flat `/sitemap.xml` of every page except the 404
  - `404.astro`
- `src/layouts/` — `BaseLayout` (document head, SEO, fonts, base CSS) → `SiteLayout` (company shell; nav variants in the `NAVS` record: `company`, `manager`, `pharmacy`; `minimal` for the contact page) / `PosLayout` (company logo + "Sentio POS" product header and footer)
- `src/components/` — `Header.astro` (shared sticky header + mobile menu), `EnquiryForm.astro`, `SiteFooter.astro`, `pos/PosFooter.astro`, `LegalDocument.astro`, `Seo.astro`, `ui/` (`CtaBand`, `Check`, `StatusBadge` live/soon pill, `CustomerCard`, `CustomerMarquee` home page logo carousel: a CSS loop on desktop; on touch screens a swipeable strip that a small script moves for the first 5 s in view), `pos/EditionSwitch.astro` (restaurants / pharmacies pill switch), `manager/Phone.astro`
- `src/data/site.ts` — site URL, routes, company details, reCAPTCHA key; `src/data/customers.ts` — restaurant and pharmacy customers (logos in `public/assets/clients/*.webp`, shown with `CustomerCard`; `HOME_CUSTOMERS` is the home page carousel, with pale `*-light.webp` logos or a text wordmark); `src/data/schema.ts` — JSON-LD nodes (Organization, WebSite, WebPage/ContactPage, Service for Sentio POS and the pharmacy edition (not SoftwareApplication, which needs a public price and reviews), FAQPage, Article, BreadcrumbList) linked by `@id`
- `src/content/legal/` — legal Markdown: `privacy.md` / `terms.md` (Sentio POS), `site-privacy.md` / `site-terms.md` (company). Frontmatter: title, description, summary, effective, updated. Section numbers are added automatically
- `src/lib/legal.ts` — placeholder guard: any `[bracketed]` text left in the legal Markdown shows as a "To be confirmed" marker in dev, and **fails `npm run build`** so drafts can't be released. `ALLOW_LEGAL_PLACEHOLDERS=1 npm run build` builds a preview anyway
- Animated mock-ups: `src/lib/{pos,manager,work,pharmacy,home}-demo.ts` are pure `frame(tick)` functions (ported from the design canvas). Astro renders one static frame (complete without JS / under reduced motion); `src/lib/bind.ts` re-renders elements marked `data-t` / `data-s` / `data-a` / `data-c` / `data-if` on each tick, only while the section is on screen. `src/lib/format.ts` has the shared `rs0` / `rs2` rupee formatters
- `src/scripts/form-handler.js` — contact form: topic radios, inline validation, reCAPTCHA v3 token, AJAX POST to Formspree, "message sent" panel
- `src/styles/` — `tokens.css` (self-hosted fonts: Inter and Space Grotesk as variable fonts via @fontsource-variable, preloaded in `BaseLayout`; JetBrains Mono 400/500 via @fontsource; plus `:root` tokens), `base.css` (shared: header/footer, buttons, cards, motion), page CSS imported by each page: `home.css`, `pos.css`, `pharmacy.css`, `manager.css`, `work.css`, `contact.css`, `legal.css`
- `public/` — static files: `assets/` (logos, `og-image.png`), `favicon/`, `robots.txt`, `site.webmanifest`, `_headers`, `_redirects`
- Brand masters: `public/assets/logo-primary.svg` / `.png` (dark text, for light backgrounds), `public/assets/logo-light.svg` (light text, used on the site), `public/assets/symbol.svg` (the bare symbol). the OG images came with the SEO pack (Nov 2026)
- Favicons (`public/favicon/`): the official set, the symbol in teal on a dark rounded square: `favicon.svg`, `favicon.ico` (16/32), `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` (listed in `site.webmanifest`)

## Key Integrations

- **Formspree** (`https://formspree.io/f/xreaallb`) — contact form backend
- **Google reCAPTCHA v3** (site key in `src/data/site.ts`, passed to the form as `data-sitekey`) — used on `/contact/` and `/pos/demo/`, and loaded by `form-handler.js` only on first interaction with the form (not on page load). It does not work on localhost (domain not registered)

## SEO

- Each page passes `title`, `description`, optional `ogTitle` / `ogDescription` (shorter social copy), `image` and `jsonLd` (a list of nodes from `schema.ts`) to its layout. `Seo.astro` emits one JSON-LD `@graph`, `og:locale en_GB`, `max-image-preview:large`, and derives the canonical URL from `site` in `astro.config.mjs`
- Open Graph images (1200×630): `public/assets/og-image.png` (company pages), `og-image-pos.png` (Sentio POS, demo, Manager, POS legal), `og-image-work.png` (case study)
- The POS FAQ (`FAQS` in `src/lib/pos-demo.ts`) feeds both the page and the FAQPage JSON-LD, so they stay in step
- `public/favicon.ico` is a root copy of `public/favicon/favicon.ico` (browsers and Google request `/favicon.ico`)
- `src/pages/sitemap.xml.ts` builds a flat `/sitemap.xml` from every page in `src/pages` (404 excluded); `robots.txt` points to it. New pages are picked up automatically

## Hosting

- Live at **https://sentiologic.com** (`SITE_URL` in `src/data/site.ts`; moved from sentiologic.site in Dec 2026). The old domain stays registered: it carries company email (Zoho) and the POS API subdomains, so never redirect or remove those
- Served by a **Cloudflare Worker with static assets** (`sentio-website`, Workers Builds), deployed from the `main` branch of https://github.com/slkasun/sentio-web.git
- Workers Builds settings: build command `npm run build`, deploy command `npx wrangler deploy`, root `/`; Node version from `.node-version`
- `wrangler.jsonc` uploads `dist/` as assets (unknown URLs serve `404.html`). `public/_headers` sets security headers (HSTS, nosniff, Referrer-Policy, Permissions-Policy, X-Frame-Options) on every path, immutable caching for `/_astro/*` (hashed, includes fonts) and one-week caching for `/assets/*` and `/favicon/*` (not hashed). Cloudflare merges headers from overlapping rules, so don't give one path two Cache-Control rules. `public/_redirects` sends the old `/pos/terminal/` and `/pos/admin/` to `/pos/#terminal` / `/pos/#admin` (301) `/work/` and the earlier `/work/vehicle-recovery-platform/` slug to the case study

## Development

```
npm install
npm run dev       # dev server at http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/
```

## Design Conventions

- Dark "futuristic" theme from the design canvas https://claude.ai/artifact/QFBuWdLHh2hwksJ4BD5mDL
- Tokens in `src/styles/tokens.css`: `--bg #060B13`, `--surface #09121D`, `--ink #E6EEF7`, `--muted #A9BACB`, `--accent #7CF2D2`, `--eyebrow #9FE9D4`; product mock-ups use light POS colours (`--pos-green #0F6E56`)
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels), self-hosted via @fontsource (Inter and Space Grotesk are variable fonts, so any weight works)
- Breakpoints: 860px (company nav collapses), 1200px (POS nav collapses), 760px / 600px / 480px for layout
- Mobile menus use the toggle in `Header.astro` with `aria-expanded`
- `prefers-reduced-motion` stops all animation and the mock-up tickers; scroll reveals use `animation-timeline: view()` where supported
