# Website design system — “Quiet Instrument”

> **Status:** v1.0 (2026-11-29). Applies to `website/` only. The firmware
> design document lives at [`../docs/DESIGN.md`](../docs/DESIGN.md); this file
> governs the marketing/documentation site.
>
> **Reference direction:** the calm, editorial visual language of
> [anthropic.com](https://www.anthropic.com) — research-grade, restrained,
> typography-led. We borrow the *system* (spacing rhythm, type hierarchy,
> warm neutrals, low elevation), not any specific layout or asset.

## 1. Principles

1. **Typography is the interface.** Serif display headings, sans-serif body,
   generous line height. Hierarchy comes from size and space, not colour.
2. **Quiet surfaces.** Warm paper tones; hairline borders instead of shadows.
   No pure `#fff` or `#000`.
3. **One motion per page.** A single slow fade-rise on the hero. Everything
   else is a colour/border transition of ~250–300 ms.
4. **Restraint over decoration.** No glows, orbs, particles, rainbow
   gradients, emoji iconography, or cartoon illustration.
5. **Editorial measure.** Long-form text caps at ~68 characters per line;
   sections breathe with 64–96 px of vertical rhythm on desktop.
6. **Accessible by default.** WCAG AA contrast, visible focus rings,
   reduced-motion support, 44 px touch targets for primary controls.

## 2. Typography

### 2.1 Stacks

| Token | Stack | Use |
|---|---|---|
| `font-serif` | `ui-serif, "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, Cambria, "Times New Roman", serif` | Display, h1–h4, card titles, stat values |
| `font-sans` | `ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | Body, UI, navigation, buttons |
| `font-mono` | `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace` | Eyebrows, code, terminals, pin tables |

No webfonts are downloaded; the system stacks keep the site self-contained
and privacy-preserving. Georgia/Palatino provide the editorial serif voice.

### 2.2 Scale

| Role | Size | Line height | Weight | Notes |
|---|---|---|---|---|
| Display (hero h1) | `clamp(2.5rem, 6vw, 4.5rem)` | 1.05 | 400 | Serif, `-0.02em` tracking |
| H1 (page title) | `2.25rem` / `3rem` md | 1.1 | 400 | Serif |
| H2 (section) | `1.875rem` / `2.25rem` md | 1.2 | 400 | Serif |
| H3 (card) | `1.25rem` | 1.3 | 400 | Serif |
| Body | `1.0625rem` (17px) | 1.75 | 400 | Sans |
| Lede | `1.25rem` | 1.65 | 400 | Sans, muted |
| Meta / caption | `0.8125rem` (13px) | 1.5 | 400 | Sans, muted |
| Eyebrow / label | `0.75rem` (12px) | 1.4 | 500 | Mono, uppercase, `0.16em` tracking |

## 3. Colour tokens

All colours are CSS variables (`--c-*`, space-separated RGB) consumed through
Tailwind aliases, so `bg-canvas/85` etc. support opacity modifiers.

### 3.1 Semantic palette

| Token | Light | Dark | Role |
|---|---|---|---|
| `canvas` | `#F7F4EE` | `#1A1815` | Page background (warm paper) |
| `surface` | `#FDFCF9` | `#221F1B` | Cards, menus, raised panels |
| `surface-muted` | `#F0ECE4` | `#2B2722` | Hover fills, inset code, notices |
| `ink` | `#1F1E1B` | `#EDE9E0` | Primary text; primary button fill |
| `ink-soft` | `#3D3A34` | `#D5CFC4` | Secondary headings, hover fill |
| `muted` | `#5F5A50` | `#B5AFA2` | Body-secondary, metadata |
| `faint` | `#756F63` | `#969084` | Captions, timestamps (still ≥ 4.5:1) |
| `line` | `#DED8CC` | `#3A362F` | Hairline borders and rules |
| `line-strong` | `#C9C2B4` | `#504A41` | Hover borders, control outlines |
| `accent` | `#A04A2E` | `#D9976F` | Links, active nav rule, focus |
| `accent-strong` | `#833A22` | `#E8AE8A` | Link hover, code text |
| `accent-soft` | `#F1E3D8` | `#38251D` | Subtle accent wash, selection |

Measured contrast (WCAG 2.1): `ink/canvas` 15.6:1, `muted/canvas` 6.1:1,
`faint/canvas` 4.6:1, `accent/canvas` 5.1:1, `canvas/ink` (primary button)
15.6:1, dark-mode equivalents all ≥ 5:1.

### 3.2 Legacy scale remap

The pre-refresh templates use Tailwind `slate` and the brand `po33` scales.
Both are **remapped to warm equivalents in `tailwind.config.js`** so existing
markup inherits the new palette without a class-by-class rewrite:

- `slate-50…950` → warm greys (`#FAF8F3` … `#1D1A16`).
- `po33-50…950` → muted clay (`#FBF3ED` … `#2B150C`); `po33-600` is the link
  clay, no longer a saturated orange.

New components use the semantic tokens above.

## 4. Spacing & layout

- Base unit **4 px** (Tailwind default scale).
- Section rhythm: `py-12` (48 px) mobile → `py-16`/`py-20` (64/80 px) desktop.
- Header height 64 px; sticky, hairline bottom border, translucent canvas.
- Content width: `max-w-5xl` (64 rem) for pages; prose measure `68ch`.
- Grid gaps: `gap-4` cards, `gap-8` columns, `gap-12` hero columns.
- Mobile: keep ≥ 24 px side padding and the same section spacing ratio; never
  collapse two sections into one.

## 5. Radii

| Token | Value | Use |
|---|---|---|
| `rounded-sm` | 4 px | Badges, keycaps, wordmark |
| `rounded-md` | 6 px | Buttons, inputs, nav items |
| `rounded-lg` | 8–12 px | Cards, dropdown, media frame |
| `rounded-full` | only for the reader FAB | avoid elsewhere |

## 6. Elevation

Shadows are almost absent. Depth is expressed with borders and background
tint. When a shadow is needed (dropdown, floating reader button):

| Token | Value |
|---|---|
| `shadow-sm` | `0 1px 2px rgb(31 30 27 / .04)` |
| `shadow-md` | `0 8px 24px -18px rgb(31 30 27 / .18)` |
| `shadow-lg` | `0 18px 48px -28px rgb(31 30 27 / .22)` |

Never combine a border and a heavy shadow on the same surface.

## 7. Motion

| Token | Value |
|---|---|
| `duration-200` | 200 ms |
| `duration-300` (default) | 300 ms |
| `duration-400` | 400 ms |
| `duration-700` | 700 ms (hero reveal only) |
| `ease-editorial` | `cubic-bezier(.22,.61,.36,1)` |

Rules:
- **One** `reveal` animation per page (hero): opacity 0→1 with a 6 px rise,
  700 ms.
- All other transitions: colour, background, border, opacity only. No scale,
  no translate on hover.
- `prefers-reduced-motion: reduce` disables all animation and shortens
  transitions.

## 8. Texture

A single faint grain (SVG `feTurbulence`, opacity ≤ 4 %) may be applied to
media frames (`.media-frame`). It never sits over body text, never animates,
and is removed in print.

## 9. Components

| Component | Spec |
|---|---|
| `.btn-primary` | Ink fill, canvas text, 6 px radius, 300 ms colour transition, no shadow |
| `.btn-secondary` | Hairline border, transparent fill, hover `surface-muted` + `line-strong` |
| `.card` | `surface` fill, hairline border, 8 px radius, 24 px padding, no shadow |
| `.card-title` | Serif, 1.25 rem, regular weight |
| `.badge` | Uppercase mono 12 px, hairline border, transparent fill, muted text |
| `.eyebrow` | Uppercase mono 12 px, `0.16em` tracking, muted |
| `.note` | 2 px clay left rule, `surface-muted` fill, 13 px text |
| `.terminal` | Warm charcoal block, hairline border, 2 px clay left rule, mono 13 px |
| `.media-frame` | Hairline border, 8 px radius, 8 px inner padding, optional grain |
| Tables | Hairline row rules, `surface-muted` header, mono for pin data |
| Reader prose | 18 px sans body, 1.8 line height, serif headings, 68ch measure |

## 10. Accessibility

- Contrast ≥ 4.5:1 for body and metadata text; ≥ 3:1 for large display text.
- Focus: 2 px `accent` outline with 2 px offset on every interactive element.
- Links are underlined in prose; UI links gain an underline on hover.
- Hit areas: buttons ≥ 40 px tall; nav items ≥ 40 px; reader FAB 48 px.
- Motion respects `prefers-reduced-motion`.
- Dark mode is an opt-in toggle; light (paper) is the default.

## 11. Prohibited

- Glows, halos, neon, floating orbs/particles/sparkles.
- Multi-stop rainbow gradients or gradient text.
- Heavy drop shadows or glassmorphism stacks.
- Emoji used as product/UI iconography.
- Pop/zoom/bounce hover animations.
- Pure white/black backgrounds.
- Autoplaying or continuous background motion.

## 12. Audit checklist

- [ ] Would this feel at home on anthropic.com?
- [ ] Is there more than one animation on the page?
- [ ] Are all surfaces bordered rather than shadowed?
- [ ] Is body text at ≥ 17 px with ≥ 1.7 line height?
- [ ] Does the layout breathe at 375 px as well as 1440 px?
- [ ] Any saturated orange, glow, emoji, or gradient left?

