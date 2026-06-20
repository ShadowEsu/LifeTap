"use client";

import { motion } from "framer-motion";
import YCBadge from "@/components/ui/YCBadge";
import { CALENDLY_URL, YC_BADGE } from "@/constants/copy";

const BANNER_HEIGHT = 44;

export default function TopBanner({ visible }: { visible: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: 0.05 }}
      className="fixed inset-x-0 top-0 z-[210] border-b border-charcoal/[0.04] bg-cream/90 backdrop-blur-sm"
      style={{ height: BANNER_HEIGHT }}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 md:px-12">
        <div className="flex min-w-0 items-center gap-2 opacity-70">
          <YCBadge size="md" className="md:hidden" />
          <YCBadge size="lg" className="hidden md:flex opacity-90" />
          <p className="truncate text-[11px] font-normal text-charcoal/40 md:text-xs">
            <span className="hidden sm:inline">{YC_BADGE.label}</span>
            <span className="sm:hidden">Y Combinator</span>
            <span className="mx-1.5 text-charcoal/25">·</span>
            <span>{YC_BADGE.batch}</span>
          </p>
        </div>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-xs font-medium text-charcoal/50 hover:text-charcoal/70 md:text-sm"
        >
          Book a demo →
        </a>
      </div>
    </motion.div>
  );
}

export const TOP_BANNER_HEIGHT = BANNER_HEIGHT;
