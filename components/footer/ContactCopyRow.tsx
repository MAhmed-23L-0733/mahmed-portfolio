"use client";

import { useEffect, useRef, useState, type ReactElement } from "react";
import { Check, Copy } from "lucide-react";

export interface ContactCopyRowProps {
  label: string;
  value: string;
  href: string;
  copyAriaLabel: string;
}

/**
 * Hairline-separated contact row with launch link and one-click clipboard copy feedback.
 */
export function ContactCopyRow({
  label,
  value,
  href,
  copyAriaLabel,
}: ContactCopyRowProps): ReactElement {
  const [copied, setCopied] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
    setCopied(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex items-center justify-between gap-3 border-b border-hairline py-4">
      <div className="min-w-0 flex-1">
        <span className="block font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase">
          {label}
        </span>
        <a
          href={href}
          className="inline-flex min-h-[44px] max-w-full items-center truncate font-sans text-sm font-medium text-ink transition-colors hover:text-ink-secondary"
        >
          {value}
        </a>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={copyAriaLabel}
        className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-hairline px-3.5 font-mono text-xs text-ink-secondary transition-colors hover:border-ink/40 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy</span>
          </>
        )}
      </button>
    </div>
  );
}
