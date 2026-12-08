# Website Design Research — Building Insulation (researching-website-design skill)

First-principles question: *"How would users naturally expect this organized if
they had never seen a website?"* — A shed owner arrives with a hot building,
not a product code. The page must answer in order: Is this my problem? → What
does it do inside my roof? → Which roll for my building? → What does it cost?

## Source Index

1. ROCKWOOL — https://www.rockwool.com — Authority: H (global category leader)
   Cites: none visible. Cross-refs: none.
2. Owens Corning Insulation — https://www.owenscorning.com/en-us/insulation — Authority: H
   Cites: none visible. Cross-refs: none.
3. Knauf Insulation — https://www.knaufinsulation.com — Authority: H
   Cites: none visible. Cross-refs: none.
4. Kingspan — https://www.kingspan.com — Authority: H — **bot-check blocked** ("Checking if you're human"), no design data extractable.
5. Reflectix — https://www.reflectixinc.com — Authority: M — **domain now serves an AlmaLinux test page** (site defunct/moved); anomaly noted.
6. Isover / EcoFoil / Armacell — browser tunnel connection failed in research environment; excluded rather than guessed.

## Design Breakthroughs (Max 3)

### BREAKTHROUGH #1 (Impact: 90/100)
Pattern: Outcome-first hero over a full-bleed in-use photo, one short headline, one CTA (ROCKWOOL: "It's worth ROCKWOOL" / "Explore more").
Principle: Buyers scan for their problem, not your catalogue. A building they recognize proves relevance in <2s.
Opportunity: Alutix hero stays outcome-led ("Reflect the heat…") with a real insulated shed photo dominant; product proof in floating card.
Sources: rockwool.com hero (Avenir, red #D20014 CTA).

### BREAKTHROUGH #2 (Impact: 85/100)
Pattern: Audience segmentation as the primary hero action (Owens Corning: "Commercial" / "Industrial" buttons under a giant stacked headline).
Principle: Users self-sort faster than any taxonomy. "I have a warehouse" beats browsing 16 SKUs.
Opportunity: "I'm insulating a…" chip row in hero → jumps to that application and pre-fills the quote segment.
Sources: owenscorning.com (Oswald 60px uppercase stacked headline, pink #D40F7D buttons).

### BREAKTHROUGH #3 (Impact: 80/100)
Pattern: Giant condensed/uppercase display type with one accent word in brand colour (Owens Oswald 60px black+pink stack; Knauf Futura-PT 40px/700 uppercase).
Principle: Industrial buyers equate oversized type with engineering confidence and scale.
Opportunity: Alutix Archivo 900 at larger clamp, accent word in gradient/teal + an italic serif counterpoint word (awwwards-style grotesk/serif mix) — keeps brand yellow/teal.
Sources: owenscorning.com, knaufinsulation.com (Futura PT, blue #009FE3, green CTA).

## Visual and Content Patterns

COLORS: ROCKWOOL red #D20014 on monochrome photography [alarm/energy]; Owens pink #D40F7D [brand mascot echo]; Knauf blue #009FE3 + green CTA [trust + go]. Alutix keeps its own: teal #1A5567, deep #0C2E3E, yellow #FFC42E — same roles (trust + action), own identity.
TYPOGRAPHY: Headers — Oswald/Futura condensed-grotesk 700–900 uppercase; Body — Roboto/Avenir regular 15–16px. Alutix: Archivo 800/900 + Inter, plus Instrument Serif italic accents.
HEADLINES: "If it's worth building / It's worth ROCKWOOL" — identity-outcome couplet [self-recognition]; "OUR BUILDING SCIENCE MAKES INSULATION SMARTER" — competence claim [trust].
CTAS: "Explore more →" [low-commitment]; "Commercial / Industrial" [self-sort]; "Get a Quote" equivalents [commitment at end].

## Contrarian Insights

Everyone: Leads with R-value/material specs.
Reality: For metal buildings, radiant share dominates — the winning pages lead with the roof problem, specs second (Alutix's own "why" copy says the same).
Evidence: ROCKWOOL/Owens/Knauf heroes contain zero specs; specs live below the fold.

Everyone: Catalogue-first navigation (16 SKUs).
Reality: Application-first paths convert — the original Alutix quote form already segments by use (warehouse, poultry, banquet…).
Evidence: Owens hero segmentation; Alutix's own form design.

## Quick Wins

ELIMINATE: Multi-line utility-bar clutter on mobile; spec text smaller than product names on cards.
SIMPLIFY: Nav to ≤5 destinations + one CTA; products grouped by layer count (their actual construction difference).
ADOPT: Numbered sections (01 Science → 07 FAQ) for scannability; giant footer wordmark; scroll progress; sticky diagram while steps scroll; layer-stack interactive (their product IS layers — show it).
