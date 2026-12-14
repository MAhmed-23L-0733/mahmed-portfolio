"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/Button";
import { portfolioData } from "@/data/portfolio";
import { VIEWPORT_ONCE, getTransition } from "@/lib/motion";
import { ContactDrawer } from "./ContactDrawer";
import { FooterBottomBar } from "./FooterBottomBar";
import { FooterPortraitCard } from "./FooterPortraitCard";

export interface EditorialFooterSectionProps {
  isContactOpen: boolean;
  onOpenContact: () => void;
  onCloseContact: () => void;
}

/**
 * Monumental editorial footer with top-bleeding studio portrait, colossal
 * single-line display name, contact CTA, bottom metadata bar, and slide-over drawer.
 */
export function EditorialFooterSection({
  isContactOpen,
  onOpenContact,
  onCloseContact,
}: EditorialFooterSectionProps): ReactElement {
  const { identity, story } = portfolioData;
  const reduced = useReducedMotion();

  return (
    <footer
      id="contact"
      className="relative overflow-x-clip border-t border-hairline bg-canvas text-ink"
    >
      <FooterPortraitCard />

      <motion.div
        initial={reduced ? false : "hidden"}
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="w-full overflow-hidden px-3 pt-8 sm:px-6 md:pt-10"
      >
        <motion.h2
          variants={{
            hidden: { y: "100%", opacity: 0 },
            visible: { y: "0%", opacity: 1 },
          }}
          transition={getTransition(reduced, 0.85)}
          className="text-center font-sans text-[clamp(2.75rem,14vw,3.5rem)] leading-[0.92] font-normal tracking-[-0.04em] whitespace-nowrap text-ink select-none sm:text-[clamp(3.5rem,13vw,14rem)]"
        >
          {identity.name}
        </motion.h2>
      </motion.div>

      <div className="mx-auto flex max-w-2xl flex-col items-center px-6 pt-6 pb-16 text-center md:pt-8 md:pb-24">
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={getTransition(reduced, 0.65, 0.16)}
          className="font-sans text-base leading-relaxed text-ink-secondary md:text-lg"
        >
          <span className="font-serif text-[1.14em] italic text-ink">
            Full stack developer
          </span>{" "}
          at Xavinex &amp; CS undergraduate at FAST-NUCES, crafting fast web
          &amp; AI products.
        </motion.p>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={getTransition(reduced, 0.6, 0.26)}
          className="mt-7 flex flex-wrap items-center justify-center gap-5"
        >
          <Button variant="primary" size="md" onClick={onOpenContact}>
            Get in touch
          </Button>
          <a
            href={story.certification.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 border-b border-hairline px-1 font-sans text-sm text-ink-secondary transition-colors duration-200 hover:border-accent-mark hover:text-ink"
          >
            <span>Credly AWS Foundations</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <FooterBottomBar />
      <ContactDrawer open={isContactOpen} onClose={onCloseContact} />
    </footer>
  );
}
