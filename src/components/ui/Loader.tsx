"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const MESSAGES = [
  "Initializing emergency response",
  "Calibrating GPS",
  "System ready",
];

export default function Loader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    let pct = 0;
    const interval = setInterval(() => {
      pct = Math.min(100, pct + (pct < 60 ? 2.5 : pct < 85 ? 1.2 : 0.4));
      setProgress(Math.floor(pct));
      if (pct >= 100 && !done.current) {
        done.current = true;
        clearInterval(interval);
        setTimeout(() => {
          setExiting(true);
          setTimeout(onComplete, 800);
        }, 300);
      }
    }, 36);
    return () => clearInterval(interval);
  }, [onComplete]);

  const message =
    progress < 35 ? MESSAGES[0] : progress < 75 ? MESSAGES[1] : MESSAGES[2];

  return (
    <AnimatePresence>
      {!exiting ? (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[5000] flex flex-col items-center justify-center bg-cream"
        >
          <div className="flex items-start gap-0.5 tabular-nums">
            <span className="text-[clamp(64px,11vw,108px)] font-semibold leading-none tracking-tight text-charcoal">
              {progress}
            </span>
            <span className="mt-3 text-xl font-normal text-charcoal/35">%</span>
          </div>
          <motion.p
            key={message}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-charcoal/40"
          >
            {message}
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
