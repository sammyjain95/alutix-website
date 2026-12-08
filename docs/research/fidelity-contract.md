# Fidelity Contract — Alutix redesign (best-parts composite)

Skill: website-design-suite-part-2-recreation (installed via skillfish).
Authority order: user instruction > Alutix's own site/content (authoritative for
copy, specs, assets, brand) > observed competitor mechanisms (inspiration only:
layout/motion patterns, never copied copy, artwork, or scene design).

## Classification

- **Authoritative** (Alutix): logo, teal/yellow palette roles, product range and
  specs (Victor 4 mm sheet: 97% reflectivity, emissivity 0.033, −50…+110 °C,
  1.2×40 m roll), applications list, plants/phones/addresses, ISO claim.
- **Observed** (competitors, mechanisms only): ROCKWOOL full-bleed outcome hero +
  single CTA; Owens Corning audience-segment hero CTAs + giant stacked type;
  Knauf uppercase grotesk + utility bar.
- **Inferred**: section order, anatomy explorer, bento spec layout, footer wordmark.
- **Prohibited**: copying competitor copy/images; inventing savings/R-values;
  purple gradients / glassmorphism-for-fashion (no reference support).

## Contract summary

- Anatomy: utility bar → sticky header → hero (outcome + in-use photo + floating
  product/stat cards) → audience chips → marquee → 01 Science (sticky SVG diagram,
  Summer/Winter) → stats → 02 Anatomy (layer explorer + spec bento) → 03 Products
  (filter grid) → 04 Applications (tab gallery) → 05 Why (compare table) →
  06 Quote (segment pills + form) → clients marquee → 07 FAQ → CTA → footer wordmark.
- Type: Archivo 800/900 display (hero H1 measured 72px/lh 70.6px @1440), Inter body,
  Instrument Serif italic accents. Palette: deep #0C2E3E, teal #1A5567, blue #2B7EA6,
  yellow #FFC42E, ice #EFF5F7.
- Motion grammar (tokens): --alx-ease cubic-bezier(0.22,1,0.36,1);
  --alx-dur-fast .25s / med .45s / slow .7s reveals; marquee 30s linear;
  foil sweep 5.5s; all disabled under prefers-reduced-motion.
- Media modes: static images only (no video/canvas) — hero eager/fetchPriority high,
  below-fold lazy + async decoding. No scroll-scrub video to verify.
- Responsive: >1024 full nav; ≤1024 burger + 3-col products; ≤860 stacked grids,
  sticky diagram off; ≤640 full-width CTAs, 2-col products, sticky Call/Quote bar,
  topbar badge hidden. Acceptance: 1440×900 and 390×844 (+ menu/anatomy states).

## Measured audit (Playwright, 2026-12-09)

| Area | Reference evidence | Implementation (measured) | Difference | Action |
|---|---|---|---|---|
| Structure | Competitors: hero-first, specs below fold | Doc 1440×11071px, no h-overflow (scrollW=1440) | None | — |
| Bounds | — | Header h75 @1440; H1 594×217 @72px; hero img 538×302 | None | — |
| Typography | Owens Oswald 60px stacked; Knauf Futura 40px/700 upper | Archivo 72px/900 lh.98 + serif italic accent | Intentional brand deviation (documented) | Kept |
| Media crop | ROCKWOOL full-bleed mono photo | Real shed photo, 16:9 cover crop in split hero | Mechanism adopted, layout kept split for B2B proof | Kept |
| Spacing | — | Wrap 1180px; sections clamp(64–110px) padding | None | — |
| Material/color | Teal/yellow brand roles | Tokens in .alx-root; measured text #122B36 on #fff | None | — |
| Motion/state | — | Winter toggle, 4-layer anatomy (4 bubble bands), Packaging filter (3 cards), Poultry tab, form success — all exercised | — | — |
| A11y safeguards | Skill §5 | **Found defect:** mobile menu did not close on Escape | Fixed: Escape handler + focus to Close + aria-expanded/controls + skip link; re-verified below | Fixed |
| Console | — | 0 errors desktop + mobile | None | — |

## Verification evidence

- `npm run check` — lint + typecheck + production build pass.
- Playwright 1440×900 + 390×844: docScrollW == viewport width (no overflow),
  0 console errors, screenshots in `docs/design-references/fidelity/`.
- Interactions exercised: Summer/Winter, layer counts 1–4, category filter,
  application tabs, audience chips (set app + quote segment), FAQ, form submit
  success, mobile menu open/Escape-close.

## Intentional deviations / unresolved

- Competitor mechanisms only — no competitor copy, imagery, or branding copied.
- Quote form is front-end only (success state); production needs Alutix email/CRM.
- Product spec graphics are Alutix's own low-res sheets (shown contain-fit).
- Two26 clone fidelity audit under this contract: not re-run here (separate draft);
  its brief lives in designer-website-clone/docs/research/two26/brief.md.
