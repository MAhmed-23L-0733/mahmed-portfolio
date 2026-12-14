import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactElement } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 font-mono text-[11px] tracking-wide transition-colors",
  {
    variants: {
      variant: {
        hairline:
          "rounded-full border border-hairline bg-transparent px-3 py-1 text-ink-secondary",
        surface:
          "rounded-full border border-hairline/60 bg-surface px-3 py-1 text-ink",
        darkPill:
          "rounded-full bg-ink/85 backdrop-blur-md px-3.5 py-1.5 text-canvas",
      },
    },
    defaultVariants: {
      variant: "hairline",
    },
  }
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({
  className,
  variant,
  ...props
}: BadgeProps): ReactElement {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}
