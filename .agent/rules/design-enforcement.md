
# Mandatory UI Pre-Flight Check — M Ahmed Editorial Portfolio

**Trigger:** Any prompt or task that involves creating, modifying, styling, or reviewing frontend UI components, layouts, shaders, CSS, or visual assets for this portfolio.

**Required Action:**
Before writing frontend code, you MUST read and apply the constraints from:
1. `DESIGN.md` (Editorial Swiss-Minimalist × Fluid Liquid Metaballs Design System)
2. `app/globals.css` (Tailwind v4 `@theme inline` tokens & `.dark` variables)
3. `.agent/skills/editorial-portfolio-motion/SKILL.md` (WebGL2 metaballs, horizontal scroll, kinetic manifesto, and Next.js 16 `cacheComponents` safety)
4. `docs/stitch/` reference HTML & manifest (`stitch-ui.md` workflow)

**Strict Execution Rules:**
- **Editorial Palette Adherence (Light Mode Default + Smooth Dark Mode):**
  - **Light Mode:**
    - Primary canvas: `#FFFFFF` (`bg-canvas`)
    - Warm stone story/panel surface: `#F7F6F2` (`bg-surface`)
    - Elevated pill/popover surface: `#FFFFFF` / `rgba(255,255,255,0.88)` (`bg-surface-elevated`)
    - Primary ink: `#0A0A0A` (`text-ink`)
    - Secondary body ink: `#3F3F46` (`text-ink-secondary`)
    - Muted metadata ink: `#8C8A84` (`text-ink-muted`)
    - Unlit kinetic manifesto ink: `#D4D2CC` (`text-ink-unlit`)
    - Hairline divider: `#E5E3DC` (`border-hairline`)
    - Micro-mark accent (`**`, `+`, `×`): `#D89B9B` (`text-accent-mark`)
  - **Dark Mode (`.dark`):**
    - Primary hero/footer canvas: `#000000` (`bg-canvas`)
    - Story/project panel surface: `#0C0C0E` (`bg-surface`)
    - Elevated pill/popover surface: `#141418` (`bg-surface-elevated`)
    - Primary ink: `#FAFAFA` (`text-ink`)
    - Secondary body ink: `#A1A1AA` (`text-ink-secondary`)
    - Muted metadata ink: `#71717A` (`text-ink-muted`)
    - Unlit kinetic manifesto ink: `#27272A` (`text-ink-unlit`)
    - Hairline divider: `#232329` (`border-hairline`)
- **Typography Pairing:**
  - `Plus Jakarta Sans` (`font-sans`) for geometric display statements, body copy, and navigation.
  - `Cormorant Garamond` italic (`font-serif italic`) for delicate high-contrast editorial emphasis words (*scale*, *full stack developer*, *seamless.*, *Selected projects*, *scroll*, *in*).
  - `IBM Plex Mono` (`font-mono`) for live Lahore clock, project indices `(02)`, technical tags, and metadata.
- **No SaaS Box Clutter:** Avoid heavy outer borders or shadow-heavy dashboard cards; rely on generous whitespace, `1px` hairlines (`border-hairline`), and organic fluid motion.
