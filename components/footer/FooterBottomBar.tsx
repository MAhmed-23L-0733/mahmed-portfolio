"use client";

import { Fragment, type ReactElement } from "react";
import { portfolioData } from "@/data/portfolio";
import { useLahoreClock } from "@/hooks/useLahoreClock";

/**
 * Minimal editorial footer bottom bar with copyright, live Lahore clock,
 * and social links separated by the blush accent asterisk.
 */
export function FooterBottomBar(): ReactElement {
  const { time, city } = useLahoreClock();
  const { identity, socials } = portfolioData;

  return (
    <div className="w-full border-t border-hairline px-5 py-6 sm:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 text-center sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-4 sm:text-left">
        <p className="font-mono text-xs tracking-[0.02em] text-ink-muted sm:justify-self-start">
          {identity.copyrightYear} © {identity.name}
        </p>

        <p className="font-mono text-xs tracking-[0.02em] text-ink-secondary tabular-nums sm:justify-self-center">
          {time} - {city}
        </p>

        <nav
          aria-label="Footer social links"
          className="flex items-center gap-1.5 text-xs text-ink-secondary sm:justify-self-end"
        >
          {socials.map((social, index) => (
            <Fragment key={social.label}>
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="text-accent-mark select-none"
                >
                  *
                </span>
              )}
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`inline-flex min-h-[44px] items-center px-1.5 transition-colors duration-200 hover:text-ink ${
                  social.shortLabel === "in"
                    ? "font-serif text-[15px] italic"
                    : "font-sans text-xs tracking-[0.02em]"
                }`}
              >
                {social.shortLabel}
              </a>
            </Fragment>
          ))}
        </nav>
      </div>
    </div>
  );
}
