# Alutix Insulations — Professional Redesign

A modern, mobile-first redesign of [alutix.com](https://www.alutix.com/) for
Alutix Insulations — aluminium air-bubble (thermal reflective) insulation
manufactured in India (Raipur, CG & Bhiwadi, RJ).

## Highlights

- Outcome-led hero with real in-use shed photography, floating product/stat cards
- "I'm insulating a…" audience selector wired into applications + quote form
- Interactive Summer/Winter heat-reflection diagram (animated SVG)
- Layer anatomy explorer (single → four-layer builds) + Victor spec bento
  (97% reflectivity, emissivity 0.033, −50 °C to +110 °C, 1.2 × 40 m rolls)
- Filterable product range (16 items) with Alutix's own product imagery
- Applications gallery: warehouses, poultry sheds, sports complexes, banquets,
  transport, homes, ducts, packaging
- Quote request form with segment pills and validation, FAQ, clients marquee
- Mobile-first: hamburger menu, sticky Call/Quote bar, no horizontal overflow

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + production build
```

## Stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 ·
Lucide icons · Archivo / Inter / Instrument Serif via `next/font`

## Notes

Design research and fidelity audit live in `docs/research/`
(`design-research.md`, `fidelity-contract.md`). Product imagery and copy are
Alutix's own, sourced from alutix.com. The quote form is front-end only —
connect it to Alutix's email/CRM in production.
