# Design

## Theme

Light, single theme. Pure white surface — the brand color (deep olive, from unroasted "green"
coffee beans) carries identity across hero, process, and lead bands. Warmth comes from a
warm-ochre accent, photography, and type — never from a tinted/cream background.

Mood phrase: *"a hillside roastery at first light — sacks of olive-green unroasted beans,
kraft paper, a warm brass scoop, sun through canvas."*

Color strategy: **Committed** — olive carries 30–60% of surface via full-bleed bands.

## Color

OKLCH throughout. No hex in components; use the CSS variables below.

| Role | OKLCH | Use |
|------|-------|-----|
| `--bg` | `oklch(1 0 0)` | pure white page surface |
| `--surface` | `oklch(0.968 0.006 130)` | cards, raised panels (barely-there tint) |
| `--ink` | `oklch(0.23 0.018 135)` | body text (≥13:1 on white) |
| `--muted` | `oklch(0.52 0.018 135)` | secondary text (≥5:1 on white) |
| `--primary` | `oklch(0.45 0.085 132)` | deep olive — brand fills, buttons |
| `--primary-deep` | `oklch(0.34 0.06 134)` | darker olive — full-bleed band backgrounds |
| `--on-primary` | `oklch(0.96 0.012 120)` | text on olive (near-white, faint warm) |
| `--accent` | `oklch(0.70 0.132 71)` | warm ochre — links, highlights, badges |
| `--on-accent` | `oklch(0.21 0.02 70)` | dark text on the light ochre |
| `--line` | `oklch(0.9 0.008 130)` | hairline borders on white |
| `--line-on-dark` | `oklch(0.5 0.03 134)` | borders inside olive bands |

Text-on-color: olive fills (mid L) → near-white text. Ochre is light (L 0.70) → dark text.

## Typography

Two families. Neither is on impeccable's reflex-reject list.

- **Display (headings, Latin):** `Bricolage Grotesque` — characterful contemporary grotesque;
  reads crafted and modern, escapes the editorial-serif lane. Weights 400–700, fluid `clamp()`.
- **Body + UI + Thai:** `Anuphan` (Cadson Demak) — clean modern Thai+Latin sans, weights 300–700.
  Thai headings use Anuphan at heavier weight (Bricolage is Latin-only; Thai glyphs fall to Anuphan).

Rationale for two-grotesque pairing: bilingual Thai constraint forces a strong Thai sans (Anuphan);
Bricolage is an expressive *display* grotesque vs Anuphan's *workhorse* sans — enough contrast.

Scale: modular ~1.25, `clamp()` on h1–h2, hero max ≤ 5.5rem. `text-wrap: balance` on headings.
Display tracking ≥ -0.02em.

## Layout

- Max content width ~72rem; fluid `clamp()` section padding that breathes on desktop.
- **Vary treatment per section** (brand permission): white sections, full-bleed olive bands,
  an asymmetric featured product. No repeated section scaffold.
- Products: cards are the right affordance → `repeat(auto-fit, minmax(min, 1fr))`, first item featured larger.
- Numbered process (01–04) kept ONLY because it is a genuine ordered sequence (bean → cup).

## Motion

- Section reveals enhance already-visible content (no visibility gated on JS class).
- `ease-out` exponential curves, 150–700ms. Staggered list entrances where it fits.
- Full `prefers-reduced-motion` fallback (instant, no transform).

## Bans honored (was violated in v1)

cream bg · `--cream` token · uppercase tracked eyebrow on every section · hero-metric template ·
identical repeated card grids · gradient text · side-stripe borders · glassmorphism-by-default.
