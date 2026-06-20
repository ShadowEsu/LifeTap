"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeroButtonPress } from "@/components/ui/MagneticButton";

export default function ProductButton() {
  const [toast, setToast] = useState(false);

  return (
    <div className="relative flex items-center justify-center">
      <div className="relative flex h-[260px] w-[260px] items-center justify-center md:h-[300px] md:w-[300px]">
        {[0, 1.4, 2.8].map((d) => (
          <div
            key={d}
            className="absolute h-[140px] w-[140px] rounded-full border border-amber/35 animate-sonar-ping md:h-[158px] md:w-[158px]"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
        <div className="relative flex h-[200px] w-[200px] items-center justify-center rounded-full bg-gradient-to-br from-[#EDE9DF] to-[#D6D2C6] shadow-sm md:h-[220px] md:w-[220px]">
          <div className="flex h-[170px] w-[170px] items-center justify-center rounded-full bg-gradient-to-br from-[#E0DBCE] to-[#C8C3B4] md:h-[186px] md:w-[186px]">
            <HeroButtonPress onPress={() => { setToast(true); setTimeout(() => setToast(false), 2000); }} />
          </div>
        </div>
      </div>
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: -4 }}
            exit={{ opacity: 0 }}
            className="absolute -bottom-2 rounded-full bg-charcoal px-4 py-1.5 text-xs font-medium text-cream"
          >
            Signal sent
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
