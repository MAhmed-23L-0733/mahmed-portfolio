# DESIGN.md — M Ahmed Editorial Full Stack Portfolio

## 1. Design Philosophy & Aesthetic Direction
An **editorial Swiss-minimalist interactive portfolio** blending crisp gallery whitespace, oversized mixed-typeface typography, and organic 3D-shaded liquid metaballs. Designed around **M Ahmed (Muhammad Ahmed)** — Full Stack Developer, Computer Science undergraduate at FAST-NUCES, and Web Development Intern at Xavinex.

- **Core Mood:** Quiet luxury meets technical precision. No cluttered SaaS boxes, no heavy card borders, no neon cyber tropes. Content breathes on expansive neutral surfaces accented by tactile organic motion, subtle `1px` hairlines, and delicate blush micro-marks (`**`, `+`, `×`).
- **Default Theme:** Light Mode (`#FFFFFF` / `#F7F6F2`) with an instant, smooth Dark Mode inversion (`#000000` / `#0C0C0E`) accessible from the persistent top-center pill toggle (`dark — ◐` / `light — ◐`).

---

## 2. Color System & Semantic Tokens

### Light Mode (Default)
| Token | CSS Variable | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--color-canvas` | `#FFFFFF` | Hero & Monumental Footer background |
| Surface | `--color-surface` | `#F7F6F2` | Warm stone story panels & Projects right column |
| Surface Elevated | `--color-surface-elevated` | `#FFFFFF` | Dropdown drawers, contact drawer, active nav pill (`rgba(255,255,255,0.88)` + blur) |
| Primary Ink | `--color-ink` | `#0A0A0A` | Headlines, active project titles, lit manifesto words |
| Secondary Ink | `--color-ink-secondary` | `#3F3F46` | Editorial bio paragraphs, experience/education details |
| Muted Ink | `--color-ink-muted` | `#8C8A84` | Live Lahore clock, inactive project items, labels |
| Unlit Ink | `--color-ink-unlit` | `#D4D2CC` | Un-scrolled manifesto typography before illumination |
| Hairline | `--color-hairline` | `#E5E3DC` | `1px` dividers between project rows, skill columns, and footer bars |
| Micro-Mark Accent | `--color-accent-mark` | `#D89B9B` | Editorial asterisks (`**`), nav separators (`+`, `×`) |

### Dark Mode (`.dark`)
| Token | CSS Variable | Hex / Value | Usage |
| :--- | :--- | :--- | :--- |
| Canvas | `--color-canvas` | `#000000` | Hero & Monumental Footer deep obsidian background |
| Surface | `--color-surface` | `#0C0C0E` | Story panels & Projects right column |
| Surface Elevated | `--color-surface-elevated` | `#141418` | Dropdown drawers, contact drawer, active nav pill |
| Primary Ink | `--color-ink` | `#FAFAFA` | Headlines, active project titles, lit manifesto words |
| Secondary Ink | `--color-ink-secondary` | `#A1A1AA` | Editorial bio paragraphs, descriptions |
| Muted Ink | `--color-ink-muted` | `#71717A` | Live Lahore clock, inactive project items |
| Unlit Ink | `--color-ink-unlit` | `#27272A` | Un-scrolled manifesto typography |
| Hairline | `--color-hairline` | `#232329` | Subtle dark `1px` dividers |
| Micro-Mark Accent | `--color-accent-mark` | `#B88686` | Muted blush/dusty rose micro-marks |

### Liquid Metaball Shader Palettes
- **Hero Light Mode:** Warm Blush Rose (`#C98E92` / `#E0B4B6`), Terracotta Clay (`#8C3C2A`), Warm Champagne Gold (`#D9C38F` / `#BFA265`).
- **Hero Dark Mode:** Cool Silver-Blue (`#BCC8DF` / `#7C8CA8`), Olive Bronze (`#645D35`), Translucent Slate (`#5E6470`).
- **Story Backdrop:** Pearlescent Frosted Stone (`#EBE9E3` / `#DEDBD2` in Light; `#1A1A20` / `#26262E` in Dark).

### Selected Projects Ambient Backdrops (Left 50% Sticky Column)
1. **Hiyerr** (`https://hiyerr.xaviatlas.com`): Cool Slate Indigo mist (`#6C7A9C`, `#A9B4CC`, `#4E5A78` in Light; `#2A334A`, `#485470`, `#1B2130` in Dark).
2. **XaviBoost** (`https://xaviboost.com`): Soft Amethyst Mauve mist (`#8673A6`, `#C1B4D8`, `#5E4D7C` in Light; `#362B4D`, `#584878`, `#211A30` in Dark).

---

## 3. Typography System

Loaded via `next/font/google` in `app/layout.tsx`:
- **Display & Body Sans (`--font-sans`):** `Plus Jakarta Sans` (Weights `400`, `500`, `600`, `700`) — tight negative tracking on large display headings (`-0.035em`), generous leading on editorial copy (`1.45`–`1.6`).
- **Editorial Serif Accent (`--font-serif`):** `Cormorant Garamond` (Regular `400` + Italic `400`, `500`) — used inline for high-contrast poetic/role emphasis (*scale*, *full stack developer*, *seamless.*, *Selected projects*, *scroll*, *in*).
- **Technical Mono (`--font-mono`):** `IBM Plex Mono` (Weights `400`, `500`) — used for project counts `(02)`, live Lahore clock `HH:MM - Lahore`, stack badges, and academic dates.

### Type Scale
| Role | Desktop Size | Mobile Size | Font & Weight | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| Hero Split Statement | `clamp(3.25rem, 6.2vw, 6.25rem)` | `clamp(2.25rem, 11vw, 3.25rem)` | Sans `400` + Serif Italic `400` | `-0.035em` |
| Hero Center Lead | `clamp(1.25rem, 1.85vw, 1.85rem)` | `1.125rem` | Sans `400` + Serif Italic inline | `-0.02em` |
| Kinetic Manifesto | `clamp(2.25rem, 4.5vw, 4.5rem)` | `clamp(1.65rem, 7vw, 2.25rem)` | Sans `400` + Serif Italic end | `-0.025em` |
| Monumental Footer Name | `clamp(3.5rem, 13vw, 14rem)` | `clamp(2.75rem, 14vw, 4.25rem)` | Sans `400` | `-0.04em` |
| Section Eyebrow / Nav | `0.8125rem` (`13px`) | `0.8125rem` | Sans `400`/`500` | `0.01em` |
| Technical Mono / Clock | `0.75rem` (`12px`) | `0.75rem` | Mono `400` | `0.02em` |

---

## 4. Layout Architecture (Single-Page Smooth Scroll)

1. **Fixed Editorial Chrome (`EditorialChrome`, `z-40`)**
   - **Top-Left:** Bold geometric monogram **`A`** (`28px`) inside a `min-h-[44px]` button; on hover smoothly expands to stacked **`Muhammad`** / **`Ahmed`** (with surname in italic serif). Clicking scrolls to `#hero`.
   - **Top-Center:** Minimal inline theme switch: `dark — ◐` (Light Mode) / `light — ◐` (Dark Mode) with smooth circular icon transition.
   - **Top-Right:** `About` `+` `Projects` `×` `Contact` where `+` and `×` are `accent-mark` micro-separators. Active/hover item gets a soft floating pill (`bg-surface-elevated/85 backdrop-blur-md rounded-full px-3.5 py-1.5`). Clicking `Projects` opens a clean floating dropdown listing `Hiyerr` and `XaviBoost` with thumbnail previews; clicking `Contact` opens the Contact Drawer.
   - **Bottom-Left:** Live **Lahore (`Asia/Karachi`)** clock (`HH:MM - Lahore`) in muted mono/sans.
   - **Bottom-Right:** Contextual cue — italic serif `scroll` in the hero, transitioning to `github * in` once scrolled past the hero.

2. **Hero Section (`#hero`, `min-h-dvh`)**
   - Full-viewport WebGL2 liquid metaball canvas behind everything (`pointer-events-none` or gentle window-level cursor tracking).
   - **3-Column Editorial Grid on Desktop (`>= 1024px`)**:
     - **Left Edge:** Oversized stacked display words: `code` / `the` / `of` (left-aligned, tight line-height `0.95`).
     - **Center Stage:** Clean, balanced composition pairing **M Ahmed's transparent studio portrait cutout** (`/portrait-cutout.png`) with the editorial intro copy (*"M Ahmed is a **full stack developer** building AI-powered web platforms and scalable software."*, blush `**` divider, and secondary credibility line covering FAST-NUCES BSCS, Xavinex, Next.js, OpenAI, and omnichannel Ads APIs) + subtle `Explore work` & `Resume / Credly` cues. The floating metaballs drift organically behind and around the portrait and text.
     - **Right Edge:** Oversized stacked display words: `is` / `craft` / *`scale`* (right-aligned, with *`scale`* in italic serif).

3. **Horizontal Scroll Story Section (`#about`)**
   - **Desktop (`>= 1024px`):** `h-[320vh]` scroll track with `sticky top-0 h-dvh overflow-hidden` container translating across 3 full-viewport horizontal spreads (`300vw`):
     - **Spread 1 — Engineering Ethos & Experience:** Warm `#F7F6F2` left column + `#FFFFFF` right spread with soft pearlescent metaballs. Features *Engineering ethos* intro + **Web Development Intern at Xavinex** (`May 2026 – Present · Lahore, Pakistan`) + organic blob-masked visual showcase of clean engineering craft.
     - **Spread 2 — Kinetic Manifesto:** Giant uppercase statement (*"GREAT SOFTWARE FEELS LIKE A NATURAL EXTENSION OF THOUGHT — FAST, SCALABLE AND* *seamless."*) illuminating smoothly word-by-word from `--color-ink-unlit` to `--color-ink` as the user scrolls.
     - **Spread 3 — Technical Stack, Education & Cloud Credential:** Editorial asymmetric grid displaying **Technical Skills** (4 crisp groups: Frontend & Mobile, Backend & Integrations, Databases & BaaS, Cloud & DevOps), **Education** (**FAST-NUCES** BSCS 2023–2027, 6th Semester; **FCCU** Pre-Engineering 2020–2023), and **AWS Academy Graduate – Cloud Foundations** with verified Credly link.
   - **Mobile & Tablet (`< 1024px`):** Automatically renders as a clean vertical stack (`#about`) with generous breathing room and zero horizontal overflow.

4. **Selected Projects Showcase (`#projects`)**
   - **50/50 Split-Screen Layout on Desktop (`>= 1024px`):**
     - **Left 50% (Sticky):** Blurred multi-radial ambient gradient canvas shifting smoothly between **Hiyerr** (slate indigo) and **XaviBoost** (amethyst mauve). Centered italic serif heading `Selected projects` with superscript mono `(02)`.
     - **Center Seam:** Sleek browser showcase frame (`rounded-2xl`, subtle dark/light bezel, clean aspect ratio) straddling the 50/50 dividing line, cycling through the active project's real screenshots (`/hiyerr/*.png` and `/xaviboost/*.png`) with smooth crossfade and screenshot selector dots.
     - **Right 50%:** Clean `#F7F6F2` (or `#0C0C0E` dark) list with `1px` `--color-hairline` bottom dividers:
       - `** Hiyerr` — AI Marketing Workspace (Next.js, OpenAI API, Organic & Paid Publishing)
       - `** XaviBoost` — AI Marketing Platform for Founders (Next.js, Google/Meta/TikTok Ads & Social APIs, OpenAI)
     - Clicking or hovering activates a project; clicking **"View Case Study"** opens an editorial Project Detail Modal with full screenshot gallery, architecture highlights, tech stack tags, and direct **Live Demo** button (`https://hiyerr.xaviatlas.com` / `https://xaviboost.com`). Note: repos are private, so display `Private Repository` subtly and prominently feature `Live Demo ↗`.

5. **Monumental Editorial Footer & Contact Drawer (`#contact`)**
   - **Top-bleeding Portrait Card:** Centered square/portrait frame (`/my image.jpeg`) anchored to the top of the footer with a floating frosted dark pill button `⋮ about me` (scrolls to `#about` or toggles quick bio card).
   - **Colossal Display Name:** Single-line full-bleed `M Ahmed` spanning edge-to-edge (`clamp(3.5rem, 13vw, 14rem)`).
   - **Subtitle & Direct Contact Trigger:** Centered editorial mix (*"*Full stack developer* at Xavinex & CS undergraduate at FAST-NUCES, crafting fast web & AI products."*) + subtle `Get in touch` pill opening the **Contact Drawer** (`ahmed.irfan4572@gmail.com` copyable, `+92 320 4829214` copyable, LinkedIn, GitHub, Credly AWS badge).
   - **Bottom Bar:** `2026 © M Ahmed` (left), `HH:MM - Lahore` (center), `github  *  in` (right).

---

## 5. Responsive & Accessibility Rules
- **No horizontal overflow** at `320px`, `375px`, `768px`, or `1440px`.
- **Touch targets:** Every interactive control (`a`, `button`) meets `44px × 44px` minimum hit area on mobile (`min-h-[44px] min-w-[44px]`).
- **Reduced motion:** Respect `prefers-reduced-motion: reduce` across WebGL metaballs and Framer Motion transitions.
- **Image Optimization:** All images use `next/image` with explicit `sizes` and `priority` on the hero portrait cutout.
