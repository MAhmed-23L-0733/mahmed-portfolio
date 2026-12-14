"use client";

import type { ReactElement } from "react";
import { ArrowUpRight, Award } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Modal } from "@/components/ui/Modal";
import { ContactCopyRow } from "./ContactCopyRow";

export interface ContactDrawerProps {
  open: boolean;
  onClose: () => void;
}

interface ProfileLink {
  label: string;
  handle: string;
  href: string;
  isCredential?: boolean;
}

/**
 * Editorial slide-over contact drawer displaying direct contact actions,
 * social profiles, and verified AWS credential link.
 */
export function ContactDrawer({ open, onClose }: ContactDrawerProps): ReactElement {
  const { identity, socials, story } = portfolioData;
  const profileLinks: ProfileLink[] = [
    { label: "GitHub", handle: "MAhmed-23L-0733", href: socials[0].href },
    { label: "LinkedIn", handle: "muhammad-ahmed-l230733", href: socials[1].href },
    {
      label: story.certification.title,
      handle: "Credly Verified Badge",
      href: story.certification.credentialUrl,
      isCredential: true,
    },
  ];

  return (
    <Modal open={open} onClose={onClose} title="Contact" variant="drawer">
      <div className="border-b border-hairline pb-5">
        <p className="font-mono text-xs text-accent-mark">**</p>
        <p className="mt-2 font-sans text-base leading-relaxed text-ink">
          Open to <span className="font-serif text-[1.12em] italic">Full Stack</span> &amp; Next.js / AI Engineering collaborations · Lahore, Pakistan
        </p>
      </div>

      <ContactCopyRow
        label="Email"
        value={identity.email}
        href={`mailto:${identity.email}`}
        copyAriaLabel="Copy email address"
      />
      <ContactCopyRow
        label="Phone"
        value={identity.phone}
        href={`tel:${identity.phone.replace(/\s+/g, "")}`}
        copyAriaLabel="Copy phone number"
      />

      <div className="pt-5">
        <p className="mb-2 font-mono text-[11px] tracking-[0.06em] text-ink-muted uppercase">
          Profiles &amp; Credentials
        </p>
        <div className="divide-y divide-hairline border-y border-hairline">
          {profileLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[44px] items-center justify-between gap-3 py-3 text-left transition-colors hover:text-ink-secondary"
            >
              <span className="min-w-0">
                <span className="block truncate font-sans text-sm font-medium text-ink">
                  {item.label}
                </span>
                <span className="block truncate font-mono text-xs text-ink-muted">
                  {item.handle}
                </span>
              </span>
              {item.isCredential ? (
                <Award className="h-4 w-4 shrink-0 text-accent-mark transition-transform duration-200 group-hover:scale-105" aria-hidden="true" />
              ) : (
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" aria-hidden="true" />
              )}
            </a>
          ))}
        </div>
      </div>
    </Modal>
  );
}
