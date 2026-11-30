# Project memory

## Product intent & audience

- Bilingual (English + Arabic) marketing site for a geotechnical engineering services company targeting Saudi Arabia clients (contact: +966 53 057 5880).
- Primary conversion actions: "Request a Quote" and phone-based contact.

## Brand personality & voice

- Professional, precision-focused engineering tone ("certified geotechnical precision").
- Trustworthy and production-grade; messaging emphasizes certification and expertise.

## Visual design & UX direction

- Core brand green: `#5CA941` used for primary CTAs and accent banners.
- Dark charcoal `#232323` used for high-contrast text and secondary dark buttons; `black` for hover.
- Primary button pattern (site-wide): shared `btn-primary` class (green) via a reusable `LinkButton` component.
- Button geometry: rounded-full pills, generous padding (e.g., `px-7 py-3.5`), bold typography, shadows for emphasis.
- On green-background banners, avoid green `btn-primary` (low contrast); instead:
  - Primary action → solid white pill (`bg-white text-[#232323]`, shadow-lg, hover `bg-slate-100`).
  - Secondary action → white-outlined pill (`border-2 border-white text-white`, hover `bg-white/15`) or solid dark charcoal (`bg-[#232323] text-white`, hover `bg-black`).
- All styling changes must be applied consistently across English and Arabic versions.

## Decisions, constraints & rationale

- Stack: Vite + React (JSX), Tailwind CSS, lucide-react icons; `@/` path alias maps to `src/`.
- Do not install extra UI/icon packages unless explicitly requested.
- Rationale for CTA button fix: green-on-green blend made "Request a Quote" invisible on the green banner; switched only the banner buttons to high-contrast white/outlined variants while leaving the shared `btn-primary` class untouched elsewhere to avoid regressions.

## Open questions & assumptions

- Assumes bilingual parity is achieved by editing both EN and AR versions of the CTA section (not via a single shared component).
- No evidence yet of a design tokens file; brand colors are inlined as Tailwind arbitrary values (`[#5CA941]`, `[#232323]`).