# Master Implementation Plan — M Ahmed Editorial Portfolio

## 1. Architecture Overview
This repository implements an editorial Swiss-minimalist single-page portfolio for **M Ahmed (Muhammad Ahmed)** built on **Next.js 16.5 (`cacheComponents: true`)**, **React 19**, **Tailwind CSS v4**, **Framer Motion**, and custom **WebGL2 GLSL `smin` liquid metaballs**.

The foundation setup is complete and verified:
- **Design System:** [DESIGN.md](../DESIGN.md) and [app/globals.css](../app/globals.css)
- **Motion & Hydration Skill:** [.agent/skills/editorial-portfolio-motion/SKILL.md](../.agent/skills/editorial-portfolio-motion/SKILL.md)
- **Stitch MCP Assets:** [docs/stitch/manifest.json](./stitch/manifest.json) (`hero.html`, `story.html`, `projects.html`, `footer.html`, `hero-shader.html`, `story-shader.html`)
- **Portrait Cutout:** `public/portrait-cutout.png` (transparent PNG verified on light & dark backgrounds) + studio original `public/my image.jpeg`
- **Project Assets:** `public/hiyerr/*` (`homepage.png`, `dashboard.png`, `howt-it-works.png`, `only_logo_1024_transparent.png`) and `public/xaviboost/*` (`homepage.png`, `dashboard.png`, `ads-manager.png`, `ai-content-creator.png`, `about-us-page.png`, `xaviboost-1024.jpeg`)

---

## 2. Shared Contracts (Read-Only for Parallel Subagents)
All 5 parallel subagents share these immutable foundation files:
- `types/portfolio.ts` — Strict TypeScript interfaces (zero `any`)
- `data/portfolio.ts` — Curated identity, hero copy, Xavinex experience, FAST-NUCES & FCCU education, skills, AWS Credly credential, social links, and **2 projects only (`hiyerr`, `xaviboost`)**
- `hooks/useTheme.ts` & `components/providers/ThemeProvider.tsx` — Light/Dark theme state (`"light"` default)
- `hooks/useLahoreClock.ts` — Live `Asia/Karachi` clock (`--:--` before mount)
- `hooks/useMediaQuery.ts` — SSR-safe media query hook
- `components/ui/Button.tsx`, `components/ui/Badge.tsx`, `components/ui/Modal.tsx` — Shared UI primitives
- `components/portfolio/PageContent.tsx` — Single-page root coordinator wiring the 5 section components

---

## 3. Disjoint File-Ownership Matrix (Zero Merge Conflicts)

| Track | Subagent Role | Owned Directory (Exclusive Write Scope) | Required Exported Entry & Props Contract |
| :--- | :--- | :--- | :--- |
| **1** | Fixed Editorial Chrome | `components/chrome/**` | `EditorialChrome({ onOpenContact, onSelectProject }: EditorialChromeProps)` in `components/chrome/EditorialChrome.tsx` |
| **2** | Hero + WebGL2 Metaballs | `components/hero/**` | `HeroSection({ onExploreWork }: HeroSectionProps)` in `components/hero/HeroSection.tsx` |
| **3** | Horizontal Scroll Story | `components/story/**` | `HorizontalStorySection()` in `components/story/HorizontalStorySection.tsx` |
| **4** | Selected Projects Showcase | `components/projects/**` | `SelectedProjectsSection({ requestedProjectSlug, onConsumeRequestedProject }: SelectedProjectsSectionProps)` in `components/projects/SelectedProjectsSection.tsx` |
| **5** | Monumental Footer & Contact | `components/footer/**` | `EditorialFooterSection({ isContactOpen, onOpenContact, onCloseContact }: EditorialFooterSectionProps)` in `components/footer/EditorialFooterSection.tsx` |

### Strict Non-Overlap Rules
1. Subagents **MUST ONLY** create or modify files inside their own assigned `components/<track>/` directory.
2. Subagents **MUST NOT** edit `app/**`, `data/portfolio.ts`, `types/portfolio.ts`, `hooks/**`, `components/ui/**`, `components/providers/**`, or `components/portfolio/PageContent.tsx`.
3. Every React component file MUST stay focused and **under 100 lines** (`enforce-modularity.md`), using helper subcomponents or local hooks inside its owned directory.
4. No `any` types (`strict-typescript.md`), no `<img>` tags (`next/image` only), and full Next.js 16 `cacheComponents` hydration safety.

---

## 4. Verification Criteria
- Each subagent verifies its module with `npx tsc --noEmit` and `npm run lint`.
- After all 5 parallel tracks complete, run **Prompt 6 (Post-Merge Final QA)** to verify `npm run build`, `npm run lint`, and visual layout across Light/Dark themes and Desktop (`1440px`), Tablet (`768px`), and Mobile (`375px`).
