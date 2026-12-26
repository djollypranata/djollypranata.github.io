# DESIGN.md — djollypranata.github.io

## Page kind
B2B finance-operations portfolio landing for hiring managers and engineering leads.

## Audience
Recruiters, hiring managers, engineering leads in construction/infrastructure finance.

## Visual language
Editorial business. Paper background (#f3f4ef), ink (#17251f), teal (#07695c) accent, navy (#092d4b) primary. Manrope sans, DM Mono for labels, Playfair Display italic for emphasis.

## Dials
ENERGY 2 / RHYTHM 2 / MOTION 2

## Decisions (one-line reasons)
- Palette: paper + ink + teal accent + navy primary (4 colors) — serves finance/editorial identity.
- Typography: Manrope for body readability, DM Mono for data labels, Playfair italic for emphasis — brand character.
- Layout: editorial split headings, varied section rhythm — content-driven composition.
- Accent: teal used at key moments only (links, kickers, status) — one deliberate accent.
- Motion: scroll-reveal + hover, reduced-motion respected — guides attention without noise.
- Grid background removed (no stated identity purpose).
- Arrows removed from CTAs (decoration without purpose).
- Registered mark removed (no evidence of registration).
- Status dots: single, no glow, no endless pulse.

## States
- Empty: JS failure fallback (#loadFallback).
- Loading: browser default (static site, no async data fetch beyond JSON import).
- Error: global error listener reveals fallback.