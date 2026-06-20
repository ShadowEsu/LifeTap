"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import YCBadge from "@/components/ui/YCBadge";
import { CALENDLY_URL, NAV_LINKS } from "@/constants/copy";
import { TOP_BANNER_HEIGHT } from "@/components/layout/TopBanner";

export default function Navigation({ visible }: { visible: boolean }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -8 }}
        animate={visible ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15 }}
        style={{ top: TOP_BANNER_HEIGHT }}
        className="fixed inset-x-0 z-[200] flex h-14 items-center justify-between border-b border-transparent bg-cream/80 px-4 backdrop-blur-md transition-colors md:h-[3.75rem] md:bg-transparent md:px-12 md:backdrop-blur-none"
      >
        <a href="#" className="flex items-center gap-2 text-base font-extrabold tracking-[-0.03em] text-charcoal">
          <YCBadge size="md" className="md:hidden" />
          LifeTap<span className="text-charcoal/30">.</span>
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal/45 transition-colors hover:text-charcoal"
            >
              {link.label}
            </a>
          ))}
          <MagneticButton href={CALENDLY_URL} variant="secondary" size="sm" external>
            Book a demo
          </MagneticButton>
          <MagneticButton href="#waitlist" variant="primary" size="sm">
            Join waitlist
          </MagneticButton>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white md:hidden"
        >
          <span className="relative block h-3.5 w-4">
            <span
              className={`absolute left-0 top-0 h-0.5 w-4 bg-charcoal transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`absolute left-0 top-[7px] h-0.5 w-4 bg-charcoal transition-opacity ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`absolute left-0 top-[14px] h-0.5 w-4 bg-charcoal transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </span>
        </button>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[190] bg-charcoal/30 backdrop-blur-sm md:hidden"
              style={{ top: TOP_BANNER_HEIGHT + 56 }}
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-x-0 z-[195] border-b border-charcoal/[0.06] bg-cream px-4 pb-6 pt-2 shadow-lg md:hidden"
              style={{ top: TOP_BANNER_HEIGHT + 56 }}
            >
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="rounded-xl px-4 py-3.5 text-base font-semibold text-charcoal active:bg-white"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href="/docs/hackathon-guide"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3.5 text-base font-semibold text-charcoal active:bg-white"
                >
                  Hackathon guide
                </a>
              </nav>
              <div className="mt-4 flex flex-col gap-2">
                <MagneticButton href="#waitlist" variant="primary" size="md" className="w-full justify-center">
                  Join waitlist
                </MagneticButton>
                <MagneticButton href={CALENDLY_URL} variant="secondary" size="md" external className="w-full justify-center">
                  Book a demo
                </MagneticButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
