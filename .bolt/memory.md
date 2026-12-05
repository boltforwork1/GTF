# Project memory

## Product intent & audience

- Bilingual (English + Arabic, RTL/LTR) marketing site for GTF, a geotechnical engineering services company targeting Saudi Arabia clients (contact: +966 53 057 5880).
- Primary conversions: "Request a Quote" and phone contact.
- Six core services, each with a dedicated `/services/<slug>` page: Construction Material Testing, Building Inspection Testing, and four others plus the newly added **Drilling Services** (`خدمات الحفر`, `/services/drilling-services`) targeting Saudi Arabia's mining/geological exploration sector.
- Drilling Services positioning: hydraulic, diamond, reverse circulation, and geotechnical drilling + consulting/logistics; GTF aims to become a regional leader in drilling.

## Brand personality & voice

- Professional, precision-focused engineering tone ("certified geotechnical precision"); trustworthy, production-grade.
- Drilling content voice: mining-sector focused, capability- and scale-oriented.

## Visual design & UX direction

- Brand green `#5CA941` for primary CTAs/accents; dark charcoal `#232323` for text/secondary buttons; black hover.
- Shared `btn-primary` class (green pill) via reusable `LinkButton`; rounded-full pills, generous padding (e.g. `px-7 py-3.5`), bold type, shadows.
- On green banners: white solid pill (primary), white-outlined or charcoal pill (secondary) — never green-on-green.
- Service page layout pattern (all 6 services): wide `max-w-7xl`, `lg:col-span-9` main + `lg:col-span-3` sticky sidebar, no in-content photos, methodology in `grid-cols-1 md:grid-cols-2` cards, Key Deliverables box, consistent styling across pages.
- Hero slider: full-bleed background images with `object-cover w-full h-full`; architectural/structural imagery preferred — no close-up portraits of people (Building Inspection Testing slide now uses modern concrete/high-rise structure imagery).
- Service imagery lives in `public/` (e.g. `/drilling-services.jpg` rig photo used for hero slide, service card, and page banner).
- All changes must be mirrored in both EN and AR versions.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react icons; `@/` alias → `src/`; no extra UI/icon packages unless requested.
- Services grid on home restructured to a balanced 3x2 for six services; Drilling Services integrated site-wide: desktop Services dropdown, mobile drawer, `/services` overview, footer links, contact quote-form dropdown, GTF Smart Assistant chatbot quick question.
- CTA fix rationale: green-on-green invisibility on banners; only banner buttons changed, shared `btn-primary` untouched elsewhere.
- Lint has one pre-existing non-blocking warning unrelated to current work; build and type check pass clean.

## Open questions & assumptions

- Assumes bilingual parity via editing both EN and AR versions separately (no single shared component for CTA section).
- No design tokens file observed; brand colors inlined as Tailwind arbitrary values (`[#5CA941]`, `[#232323]`).
- Exact copy for the four non-drilling service pages' methodology/deliverables not yet verified against memory; drilling page matches the established pattern.