"use client";

import { motion } from "framer-motion";
import { TOP_BANNER_HEIGHT } from "@/components/layout/TopBanner";

const NAV_HEIGHT = 56;

export default function AlertBeacon({ visible }: { visible: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="pointer-events-none fixed left-4 z-[180] md:left-12"
      style={{ top: TOP_BANNER_HEIGHT + NAV_HEIGHT + 10 }}
      aria-hidden
    >
      <div className="flex items-center gap-2 rounded-full border border-red-200/90 bg-white/95 py-1.5 pl-2 pr-3 shadow-[0_4px_20px_rgba(239,68,68,0.2)] backdrop-blur-sm">
        <span className="relative flex h-3 w-3 shrink-0">
          <span className="absolute inset-0 animate-alert-ping rounded-full bg-red-500/45" />
          <span className="relative m-auto h-2 w-2 animate-alert-blink rounded-full bg-red-500" />
        </span>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-red-600">
          Alert
        </span>
      </div>
    </motion.div>
  );
}
