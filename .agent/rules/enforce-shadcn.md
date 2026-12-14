
# Shared UI Component Enforcement

When building, updating, or refactoring UI components, reuse shared editorial primitives from `@/components/ui` rather than unstyled native HTML buttons, badges, or ad-hoc dialogs.

## Core Constraints
1. **Shared UI Primitives:** Reuse `@/components/ui/Button`, `@/components/ui/Badge`, and `@/components/ui/Modal` wherever buttons, tags/pills, or drawers/modals are rendered.
2. **Imports:** Always use absolute path imports pointing to the UI directory (e.g., `import { Button } from "@/components/ui/Button"`).
3. **Icons:** Use `lucide-react` (`strokeWidth={1.5}`) for standard interface icons and crisp inline SVG or `next/image` assets for custom marks and logos.
4. **Styling:** Merge conditional classes with `cn()` from `@/lib/utils` and follow `tailwind-standards.md`.
