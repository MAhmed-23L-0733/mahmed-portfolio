# Parallel Subagent Prompts — M Ahmed Editorial Portfolio

Use **Prompts 1 through 5** in parallel across 5 subagents. Each track owns a completely disjoint directory inside `components/` so there are zero file conflicts. Once all 5 finish, run **Prompt 6** for final build & visual QA.

---

## Subagent 1 — Fixed Editorial Chrome (`components/chrome/**`)

```text
You are Subagent 1, responsible for building the Fixed Editorial Chrome for M Ahmed's portfolio.

OWNERSHIP & BOUNDARIES:
- You ONLY own files inside `components/chrome/` (main entry: `components/chrome/EditorialChrome.tsx`).
- DO NOT modify `app/**`, `data/portfolio.ts`, `types/portfolio.ts`, `hooks/**`, `components/ui/**`, `components/providers/**`, `components/portfolio/PageContent.tsx`, or any sibling folder (`hero/`, `story/`, `projects/`, `footer/`).
- Keep the exact exported symbol and props contract in `components/chrome/EditorialChrome.tsx`:
  `export interface EditorialChromeProps { onOpenContact: () => void; onSelectProject: (slug: string) => void; }`
  `export function EditorialChrome(props: EditorialChromeProps): ReactElement`

REQUIRED PRE-READING:
1. `DESIGN.md`
2. `.agent/rules/design-enforcement.md`, `.agent/rules/enforce-modularity.md`, `.agent/rules/responsive_ui_design_skill.md`, `.agent/rules/strict-typescript.md`, `.agent/rules/performance-standards.md`
3. `.agent/skills/editorial-portfolio-motion/SKILL.md`
4. `docs/stitch/hero.html` (for chrome reference)
5. `data/portfolio.ts` and `types/portfolio.ts`

IMPLEMENTATION REQUIREMENTS:
1. Top-Left Monogram (`A`):
   - Bold geometric `A` (`28px`) anchored top-left (`z-40`).
   - On desktop hover/focus, smoothly expand via Framer Motion to reveal stacked `Muhammad` / `Ahmed` (`Ahmed` in `font-serif italic`).
   - Clicking smoothly scrolls to `#hero`. Minimum `44x44px` hit target on mobile.
2. Top-Center Theme Toggle:
   - Minimal inline switch displaying `dark — ◐` in Light Mode and `light — ◐` in Dark Mode using `useTheme()` from `@/hooks/useTheme`.
   - Include a crisp circular half-moon indicator that rotates smoothly on toggle, inside a subtle floating pill (`min-h-[44px]` on mobile).
3. Top-Right Navigation & Projects Dropdown:
   - Desktop: `About + Projects × Contact` where `+` and `×` are delicate `--color-accent-mark` (`#D89B9B`) micro-separators.
   - Hover/active items show a subtle frosted floating pill (`bg-surface-elevated/85 backdrop-blur-md rounded-full`).
   - Clicking `Projects` toggles an editorial floating dropdown panel listing ONLY `Hiyerr` and `XaviBoost` from `portfolioData.projects` with their `next/image` logo/thumbnail (`only_logo_1024_transparent.png` / `xaviboost-1024.jpeg`), tagline, and click handler calling `onSelectProject(project.slug)` and closing the menu. Support Escape key & outside-click dismissal.
   - Mobile (`< 768px`): Clean compact menu button / minimal drawer or inline touch-friendly bar (`44x44px` minimum hit targets, zero horizontal overflow at `320px`/`375px`).
4. Bottom Persistent Corners:
   - Bottom-left: Live Lahore clock `{time} - {city}` using `useLahoreClock()` (`--:--` safe before mount).
   - Bottom-right: Contextual cue — `font-serif italic` `"scroll"` when near the top (`window.scrollY < window.innerHeight * 0.65`), smoothly cross-fading to `github  *  in` links (from `portfolioData.socials`, with `accent-mark` `*`) once scrolled past the hero. Guard all scroll listeners inside `useEffect`.
5. Modularity & Strict TS:
   - Decompose into focused helper components inside `components/chrome/` (`MonogramMark.tsx`, `ProjectsDropdown.tsx`, `BottomChromeBar.tsx`, etc.) so EVERY component file is strictly under 100 lines. Zero `any`, explicit return types on all functions/hooks, `next/image` only.

VERIFICATION:
Run `npx tsc --noEmit` and `npm run lint` and confirm zero errors or warnings in `components/chrome/**`.
```

---

## Subagent 2 — Hero + WebGL2 Liquid Metaballs + Portrait Cutout (`components/hero/**`)

```text
You are Subagent 2, responsible for building the Hero Section and interactive WebGL2 Liquid Metaball Canvas for M Ahmed's portfolio.

OWNERSHIP & BOUNDARIES:
- You ONLY own files inside `components/hero/` (main entry: `components/hero/HeroSection.tsx`).
- DO NOT modify `app/**`, `data/portfolio.ts`, `types/portfolio.ts`, `hooks/**`, `components/ui/**`, `components/providers/**`, `components/portfolio/PageContent.tsx`, or any sibling folder (`chrome/`, `story/`, `projects/`, `footer/`).
- Keep the exact exported symbol and props contract in `components/hero/HeroSection.tsx`:
  `export interface HeroSectionProps { onExploreWork: () => void; }`
  `export function HeroSection(props: HeroSectionProps): ReactElement`

REQUIRED PRE-READING:
1. `DESIGN.md`
2. `.agent/rules/design-enforcement.md`, `.agent/rules/enforce-modularity.md`, `.agent/rules/responsive_ui_design_skill.md`, `.agent/rules/strict-typescript.md`, `.agent/rules/performance-standards.md`
3. `.agent/skills/editorial-portfolio-motion/SKILL.md`
4. `docs/stitch/hero.html` and `docs/stitch/hero-shader.html`
5. `data/portfolio.ts` and `types/portfolio.ts`

IMPLEMENTATION REQUIREMENTS:
1. Interactive WebGL2/WebGL Liquid Metaballs (`components/hero/MetaballCanvas.tsx` + shader/hook helpers):
   - Full-viewport `<canvas>` behind the hero content (`pointer-events-none`, `aria-hidden="true"`).
   - Smooth-minimum (`smin`) SDF fragment shader over 5 drifting blobs (4 autonomous organic blobs + 1 subtle mouse-tracked blob with exponential smoothing).
   - Smoothly interpolate uniform colors (~450ms lerp) when `useTheme().theme` switches between Light Mode (warm blush rose `#C98E92`, terracotta clay `#8C3C2A`, champagne gold `#D9C38F` over `#FFFFFF`) and Dark Mode (silver-blue `#BCC8DF`, olive bronze `#645D35`, slate `#5E6470` over `#000000`).
   - Clamp DPR `<= 2`, handle `ResizeObserver`, pause `requestAnimationFrame` when offscreen (`IntersectionObserver`) or tab hidden, respect `prefers-reduced-motion: reduce` (render static balanced frame), and provide a graceful CSS radial-gradient fallback if WebGL fails. Clean up GL resources on unmount.
2. Editorial 3-Column Hero Composition (`HeroSection.tsx` + subcomponents):
   - Anchor `id="hero"`, `min-h-dvh`, generous padding clearing top/bottom fixed chrome.
   - Left edge (`>= 1024px`): Oversized stacked display words `code` / `the` / `of` (`clamp(3.25rem, 6.2vw, 6.25rem)`, `leading-[0.95]`, `tracking-[-0.035em]`).
   - Right edge (`>= 1024px`): Oversized stacked display words `is` / `craft` / *`scale`* (`scale` in `font-serif italic`).
   - Center stage: Pair `portfolioData.identity.portraitCutout` (`/portrait-cutout.png`) rendered via `next/image` (`priority`, crisp transparent silhouette blending seamlessly over the metaballs in both Light & Dark modes) with the editorial bio block:
     - Lead statement: `M Ahmed is a ` + *`full stack developer`* (`font-serif italic`) + ` engineering AI-powered web platforms and scalable software.`
     - Delicate `--color-accent-mark` `**` divider
     - Secondary summary (`portfolioData.hero.secondarySummary`)
     - Subtle `Explore work` trigger calling `onExploreWork` + `AWS Cloud Certified ↗` link to `portfolioData.story.certification.credentialUrl` (`target="_blank"`).
   - Mobile & Tablet (`< 1024px`): Responsive stacked editorial layout showing a compact split headline banner + centered portrait cutout + bio + CTAs without horizontal overflow at `320px`/`375px`.
3. Modularity & Strict TS:
   - Split shader source, WebGL lifecycle hook (`useMetaballShader.ts`), `MetaballCanvas.tsx`, and hero text/portrait subcomponents so EVERY React component file is strictly under 100 lines. Zero `any`, explicit return types.

VERIFICATION:
Run `npx tsc --noEmit` and `npm run lint` and confirm zero errors or warnings in `components/hero/**`.
```

---

## Subagent 3 — Horizontal Scroll Story + Kinetic Manifesto (`components/story/**`)

```text
You are Subagent 3, responsible for building the Horizontal Scroll Story, Kinetic Manifesto, and Skills/Education/Experience Spread for M Ahmed's portfolio.

OWNERSHIP & BOUNDARIES:
- You ONLY own files inside `components/story/` (main entry: `components/story/HorizontalStorySection.tsx`).
- DO NOT modify `app/**`, `data/portfolio.ts`, `types/portfolio.ts`, `hooks/**`, `components/ui/**`, `components/providers/**`, `components/portfolio/PageContent.tsx`, or any sibling folder (`chrome/`, `hero/`, `projects/`, `footer/`).
- Keep the exact exported symbol in `components/story/HorizontalStorySection.tsx`:
  `export function HorizontalStorySection(): ReactElement`

REQUIRED PRE-READING:
1. `DESIGN.md`
2. `.agent/rules/design-enforcement.md`, `.agent/rules/enforce-modularity.md`, `.agent/rules/responsive_ui_design_skill.md`, `.agent/rules/strict-typescript.md`, `.agent/rules/performance-standards.md`
3. `.agent/skills/editorial-portfolio-motion/SKILL.md`
4. `docs/stitch/story.html` and `docs/stitch/story-shader.html`
5. `data/portfolio.ts` and `types/portfolio.ts`

IMPLEMENTATION REQUIREMENTS:
1. Desktop Sticky Horizontal Scroll (`>= 1024px` via `useMediaQuery("(min-width: 1024px)")`):
   - Outer section `#about` with `h-[320vh]` scroll travel track and `sticky top-0 h-dvh overflow-hidden` viewport.
   - Inner `300vw` flex track translated smoothly along X (`0` to `-200vw`) using Framer Motion `useScroll({ target })` + `useTransform` + `useSpring` (respecting `prefers-reduced-motion`).
   - Subtle pearlescent frosted liquid metaball backdrop (`StoryBackdropCanvas.tsx`, adapted from `docs/stitch/story-shader.html` with Dark Mode awareness) floating behind the spreads.
2. Three Cohesive Editorial Spreads:
   - **Spread 1 — Engineering Ethos & Experience (`StoryEthosPanel.tsx`):**
     - Warm `bg-surface` left zone + `bg-canvas/70` right zone.
     - Italic serif eyebrow `Engineering ethos` + lead copy (`Ahmed bridges *architecture and interface*, turning complex AI pipelines and multi-platform APIs into *seamless web products.*`).
     - Experience card/block for **Web Development Intern — Xavinex** (`May 2026 – Present · Lahore, Pakistan`) with clean editorial highlights.
     - Organic CSS `clip-path` / animated SVG blob-masked visual showcase (clean geometric UI composition or studio portrait detail) that subtly morphs.
   - **Spread 2 — Kinetic Scroll-Lit Manifesto (`StoryManifestoPanel.tsx`):**
     - Giant uppercase display statement from `portfolioData.story.manifestoLines`:
       `GREAT SOFTWARE / FEELS LIKE A NATURAL / EXTENSION OF THOUGHT — / FAST, SCALABLE AND` + *`seamless.`* (`font-serif italic`).
     - Map scroll progress across `[0.28, 0.68]` so each word smoothly transitions from `text-ink-unlit` (`#D4D2CC` light / `#27272A` dark) to `text-ink` (`#0A0A0A` light / `#FAFAFA` dark).
   - **Spread 3 — Technical Stack, Education & Cloud Credential (`StoryCredentialsPanel.tsx`):**
     - Clean asymmetric editorial grid with `1px` `border-hairline` dividers:
       - **Technical Skills** (all 4 categories from `portfolioData.story.skillCategories` rendered cleanly without clutter).
       - **Education** (**FAST – NUCES** BSCS 2023–2027, 6th Semester & **FCCU** Pre-Engineering 2020–2023).
       - **AWS Academy Graduate – Cloud Foundations** with direct verified Credly link (`target="_blank"`, `rel="noopener noreferrer"`).
3. Responsive Vertical Stack (`< 1024px`):
   - When `useMediaQuery("(min-width: 1024px)")` is `false`, render the exact 3 spreads as a crisp vertical stack inside `#about` with all manifesto words legible (`text-ink`), zero horizontal overflow, and `44x44px` touch targets.
4. Modularity & Strict TS:
   - Keep EVERY component file strictly under 100 lines. Zero `any`, explicit return types, `next/image` only.

VERIFICATION:
Run `npx tsc --noEmit` and `npm run lint` and confirm zero errors or warnings in `components/story/**`.
```

---

## Subagent 4 — Selected Projects `(02)` Split Showcase + Case-Study Modal (`components/projects/**`)

```text
You are Subagent 4, responsible for building the Selected Projects Split Showcase and Case Study Modal for M Ahmed's portfolio.

OWNERSHIP & BOUNDARIES:
- You ONLY own files inside `components/projects/` (main entry: `components/projects/SelectedProjectsSection.tsx`).
- DO NOT modify `app/**`, `data/portfolio.ts`, `types/portfolio.ts`, `hooks/**`, `components/ui/**`, `components/providers/**`, `components/portfolio/PageContent.tsx`, or any sibling folder (`chrome/`, `hero/`, `story/`, `footer/`).
- Keep the exact exported symbol and props contract in `components/projects/SelectedProjectsSection.tsx`:
  `export interface SelectedProjectsSectionProps { requestedProjectSlug: string | null; onConsumeRequestedProject: () => void; }`
  `export function SelectedProjectsSection(props: SelectedProjectsSectionProps): ReactElement`

REQUIRED PRE-READING:
1. `DESIGN.md`
2. `.agent/rules/design-enforcement.md`, `.agent/rules/enforce-modularity.md`, `.agent/rules/responsive_ui_design_skill.md`, `.agent/rules/strict-typescript.md`, `.agent/rules/performance-standards.md`
3. `.agent/skills/editorial-portfolio-motion/SKILL.md`
4. `docs/stitch/projects.html`
5. `data/portfolio.ts` and `types/portfolio.ts`

IMPLEMENTATION REQUIREMENTS:
1. 50/50 Split-Screen Layout on Desktop (`>= 1024px`):
   - Section `#projects`, `min-h-dvh`, `border-t border-hairline`.
   - **Left 50% (Sticky):** Blurred multi-radial ambient gradient backdrop that cross-fades smoothly (`duration-700`) between **Hiyerr** (slate indigo) and **XaviBoost** (amethyst mauve) using `activeProject.accentGradient[theme]`. Displays centered italic serif heading `Selected projects` with superscript mono `(02)`.
   - **Center Seam Browser Showcase (`ProjectPreviewFrame.tsx`):** Sleek rounded-2xl browser frame straddling/bridging the 50/50 split line (positioned cleanly on the seam or centered cleanly on mobile), displaying the active project's real screenshots (`/hiyerr/*.png`, `/xaviboost/*.png`) via `next/image` with smooth `AnimatePresence` crossfade, subtle auto/manual screenshot switcher dots, and active screenshot label.
   - **Right 50% (`ProjectListPanel.tsx`):** Clean `bg-surface` column listing ONLY the 2 projects (`** Hiyerr` and `** XaviBoost`) separated by `1px` `border-hairline` bottom dividers:
     - Active project renders in crisp `text-ink`; inactive in `text-ink-muted` with hover/click activation.
     - Shows concise summary, curated tech pills (`Badge`), subtle `Private Repository` note, `Live Demo ↗` external link (`https://hiyerr.xaviatlas.com` / `https://xaviboost.com`), and `View Case Study` button (`Button`).
2. Editorial Case Study Modal (`ProjectCaseStudyModal.tsx` using `@/components/ui/Modal`):
   - Opens on `View Case Study` (or clicking the preview frame).
   - Displays full interactive screenshot gallery (clickable thumbnails switching the hero preview), role & year metadata, engineering highlights list, full tech stack tags, `Private Repository` status, and prominent `Open Live Demo ↗` link.
3. Programmatic Navigation Sync:
   - Handle `requestedProjectSlug` cleanly (activate matching project index when non-null and call `onConsumeRequestedProject()`).
4. Mobile & Tablet (`< 1024px`):
   - Clean single-column vertical flow showing the ambient header, crisp browser preview frame with screenshot dots, and interactive project cards with `44x44px` minimum touch targets and zero horizontal overflow.
5. Modularity & Strict TS:
   - Keep EVERY component file strictly under 100 lines. Zero `any`, explicit return types, `next/image` only. Note: `public/hiyerr/howt-it-works.png` is spelled `howt-it-works.png` in `data/portfolio.ts` — always consume `portfolioData.projects` directly rather than hardcoding paths.

VERIFICATION:
Run `npx tsc --noEmit` and `npm run lint` and confirm zero errors or warnings in `components/projects/**`.
```

---

## Subagent 5 — Monumental Editorial Footer + Contact Drawer (`components/footer/**`)

```text
You are Subagent 5, responsible for building the Monumental Editorial Footer and Contact Drawer for M Ahmed's portfolio.

OWNERSHIP & BOUNDARIES:
- You ONLY own files inside `components/footer/` (main entry: `components/footer/EditorialFooterSection.tsx`).
- DO NOT modify `app/**`, `data/portfolio.ts`, `types/portfolio.ts`, `hooks/**`, `components/ui/**`, `components/providers/**`, `components/portfolio/PageContent.tsx`, or any sibling folder (`chrome/`, `hero/`, `story/`, `projects/`).
- Keep the exact exported symbol and props contract in `components/footer/EditorialFooterSection.tsx`:
  `export interface EditorialFooterSectionProps { isContactOpen: boolean; onOpenContact: () => void; onCloseContact: () => void; }`
  `export function EditorialFooterSection(props: EditorialFooterSectionProps): ReactElement`

REQUIRED PRE-READING:
1. `DESIGN.md`
2. `.agent/rules/design-enforcement.md`, `.agent/rules/enforce-modularity.md`, `.agent/rules/responsive_ui_design_skill.md`, `.agent/rules/strict-typescript.md`, `.agent/rules/performance-standards.md`
3. `.agent/skills/editorial-portfolio-motion/SKILL.md`
4. `docs/stitch/footer.html`
5. `data/portfolio.ts` and `types/portfolio.ts`

IMPLEMENTATION REQUIREMENTS:
1. Monumental Footer Layout (`#contact`):
   - **Top-Bleeding Portrait Card:** Centered square/portrait frame displaying `portfolioData.identity.portraitStudio` (`/my image.jpeg`) via `next/image` anchored flush to the top border of the footer (`overflow-hidden`), with a floating dark frosted pill button `⋮ about me` (`Button` / `Badge` styling) overlapping its bottom edge; clicking smoothly scrolls to `#about`.
   - **Colossal Single-Line Display Name:** Full-bleed `M Ahmed` spanning edge-to-edge (`text-[clamp(3.5rem,13vw,14rem)] leading-[0.92] tracking-[-0.04em] whitespace-nowrap`) safely fitted so it never causes horizontal page overflow on mobile (`320px`/`375px`) or desktop (`1440px`).
   - **Editorial Subtitle & Direct Contact CTA:**
     - Centered mixed serif-italic & sans subtitle: `*Full stack developer* at Xavinex & CS undergraduate at FAST-NUCES, crafting fast web & AI products.`
     - Primary pill trigger `Get in touch` calling `onOpenContact`, alongside a secondary hairline link to Credly AWS Cloud Foundations badge.
   - **Minimal Bottom Editorial Bar:**
     - Left: `2026 © M Ahmed`
     - Center: Live Lahore clock `{time} - {city}` via `useLahoreClock()` (hidden or stacked cleanly on small mobile so it doesn't collide with `EditorialChrome` fixed corner clock — keep spacing harmonious!)
     - Right: `github  *  in` links from `portfolioData.socials` with `--color-accent-mark` `*`.
2. Slide-Over Contact Drawer (`ContactDrawer.tsx` using `@/components/ui/Modal` with `variant="drawer"`):
   - Controlled by `isContactOpen` / `onCloseContact`.
   - Clean hairline-separated contact rows:
     - **Email:** `ahmed.irfan4572@gmail.com` with one-click copy-to-clipboard button (`Copied` state feedback) + `mailto:` launch link.
     - **Phone:** `+92 320 4829214` with one-click copy button + `tel:` link.
     - **Profiles & Credentials:** GitHub (`MAhmed-23L-0733`), LinkedIn (`muhammad-ahmed-l230733`), and **AWS Academy Graduate – Cloud Foundations** Credly badge link (`target="_blank"`).
     - Quick availability summary (`Open to Full Stack & Next.js / AI Engineering collaborations · Lahore, Pakistan`).
   - All buttons/links have `min-h-[44px]` touch targets on mobile.
3. Modularity & Strict TS:
   - Split into focused subcomponents (`FooterPortraitCard.tsx`, `ContactDrawer.tsx`, `FooterBottomBar.tsx`) so EVERY component file is strictly under 100 lines. Zero `any`, explicit return types, `next/image` only.

VERIFICATION:
Run `npx tsc --noEmit` and `npm run lint` and confirm zero errors or warnings in `components/footer/**`.
```

---

## Prompt 6 — Post-Merge Final QA & Visual Verification (Run After Subagents 1–5 Complete)

```text
All 5 parallel subagents have finished implementing `components/chrome/`, `components/hero/`, `components/story/`, `components/projects/`, and `components/footer/`.

Run full integration verification:
1. Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` — fix any cross-module TypeScript, ESLint, Next.js 16 `cacheComponents`, or image-domain issues.
2. Verify every component file across `components/` respects `.agent/rules/enforce-modularity.md` (< 100 lines per component) and zero `any` types (`strict-typescript.md`).
3. Start the dev/prod server and visually inspect the live portfolio in a headless/Chrome browser across:
   - Desktop (`1440x900`) Light Mode & Dark Mode (Hero metaballs + portrait cutout, Horizontal Story scroll & kinetic manifesto, Selected Projects `(02)` Hiyerr & XaviBoost previews + modal, Monumental Footer + Contact Drawer).
   - Mobile (`375x812`) Light Mode & Dark Mode (verify zero horizontal overflow, clean vertical fallback for Story & Projects, 44x44px touch targets, live Lahore clock).
4. Polish any visual overlap, spacing, or dark-mode contrast issues and re-run `npm run build` to confirm clean pass.
```
