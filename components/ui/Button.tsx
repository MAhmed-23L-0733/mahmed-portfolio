"use client";

import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ReactElement } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 font-sans text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/30 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-ink text-canvas hover:opacity-85 rounded-full",
        outline:
          "border border-hairline bg-transparent text-ink hover:bg-surface rounded-full",
        ghost: "bg-transparent text-ink hover:bg-surface/80 rounded-full",
        pill: "bg-surface-elevated/85 backdrop-blur-md text-ink border border-hairline/70 hover:bg-surface-elevated rounded-full",
      },
      size: {
        sm: "min-h-[44px] md:min-h-0 md:h-9 px-4 text-xs",
        md: "min-h-[44px] md:h-10 px-5 text-sm",
        lg: "min-h-[44px] h-12 px-7 text-sm",
        icon: "min-h-[44px] min-w-[44px] md:h-10 md:w-10 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({
  className,
  variant,
  size,
  type = "button",
  ...props
}: ButtonProps): ReactElement {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
