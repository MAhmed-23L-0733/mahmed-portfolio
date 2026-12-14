---
name: editorial-portfolio-motion
description: Implementation standards for M Ahmed's editorial portfolio motion system — WebGL2 GLSL smooth-minimum liquid metaballs, desktop sticky horizontal scroll, kinetic scroll-lit manifesto, split-screen project showcase synchronization, and Next.js 16 cacheComponents hydration safety.
---

# Editorial Portfolio Motion & Architecture Skill

Follow these patterns when building the Hero, Story, Selected Projects, Chrome, or Footer modules.

## 1. WebGL2 Liquid Metaballs (`smin` SDF Shader)
- **Technology:** Custom lightweight `<canvas>` WebGL2 (with clean WebGL1 / radial-gradient CSS fallback if WebGL context creation fails) running a fragment shader.
- **Smooth-Minimum Blending:** Use polynomial smooth minimum (`smin(a, b, k)`) over 4–6 drifting circular SDFs so orbs organically stretch, merge, and separate like liquid mercury/glass.
- **DPR & Performance:**
  - Clamp `devicePixelRatio` to `Math.min(window.devicePixelRatio || 1, 2)` and resize via `ResizeObserver`.
  - Pause `requestAnimationFrame` when the canvas is off-screen (`IntersectionObserver`) or `document.hidden` is true.
  - Always clean up `cancelAnimationFrame`, `ResizeObserver`, and `gl.getExtension('WEBGL_LOSS_CONTEXT')` on unmount.
- **Reduced Motion:** Check `window.matchMedia('(prefers-reduced-motion: reduce)')` inside `useEffect`. When active, render a single static balanced frame (or gentle CSS gradient orbs) with zero animation loop.
- **Theme Uniform Interpolation:** Smoothly lerp shader color uniforms (`uBgColor`, `uOrbColors`) over ~450ms when switching between Light Mode and Dark Mode so the palette glides instead of snapping.
- **Mouse Interaction:** Track normalized pointer coordinates gently with exponential smoothing (`lerp(..., 0.05)`) to subtly nudge the center-ambient metaball without jarring jumps.

## 2. Desktop Sticky Horizontal Scroll (`HorizontalStorySection`)
- **Desktop (`>= 1024px`):**
  - Outer wrapper has explicit scroll travel height (e.g. `h-[320vh]`) containing a `sticky top-0 h-dvh overflow-hidden` viewport.
  - Inner horizontal track (`flex w-[300vw] h-full`) translates smoothly via `translate3d(-progress * 200vw, 0, 0)` driven by `framer-motion` `useScroll` + `useTransform` + `useSpring` (or passive scroll listener).
- **Mobile & Tablet (`< 1024px`):**
  - Disable horizontal scroll-jacking completely (`useMediaQuery('(min-width: 1024px)')`). Render the 3 story panels as a clean vertical editorial stack with generous `py-16 px-6` rhythm and zero horizontal page overflow.

## 3. Kinetic Scroll-Lit Manifesto
- Split manifesto phrases into discrete word spans inside `Panel B`.
- Map scroll progress across `[0.30, 0.68]` so each word smoothly transitions color from `--color-ink-unlit` (`#D4D2CC` light / `#27272A` dark) to `--color-ink` (`#0A0A0A` light / `#FAFAFA` dark).
- Keep the final emphasis word (*seamless.*) styled in `font-serif italic font-normal`.

## 4. Split-Screen Project Showcase (`SelectedProjectsSection`)
- **Desktop 50/50 Split:**
  - Left 50% (`sticky top-0 h-dvh`): Atmospheric blurred gradient canvas whose multi-stop CSS radial gradients cross-fade smoothly (`transition-colors duration-700`) to match the active project's `accentGradient`. Displays `Selected projects` in `font-serif italic` + `(02)` in `font-mono`.
  - Center Seam: Floating device browser frame (`rounded-2xl` with subtle traffic-light dots + active project screenshot via `next/image`) straddling the 50/50 split seam, morphing smoothly via `AnimatePresence` / `layoutId`.
  - Right 50%: Hairline-divided interactive list of projects (`** Hiyerr`, `** XaviBoost`) with muted/active opacity states, click-to-preview, and button/row action to open the Project Case Study Modal.
- **External Programmatic Selection:** Support `requestedProjectSlug` prop from `PageContent` so clicking a project from the top-right `Projects` dropdown scrolls smoothly to `#projects`, activates that project, and opens/focuses its preview.

## 5. Next.js 16 `cacheComponents: true` Safety
- **No Un-guarded Time or Browser APIs During Render:** Never call `new Date()`, `window`, `document`, or `localStorage` during component render or inside Server Components.
- Always initialize client-only values (Lahore clock `"--:--"`, `useMediaQuery` `false`, theme hydration) deterministically, and populate real values inside `useEffect`.
