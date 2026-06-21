"use client";

import { motion } from "framer-motion";

export type HighlightColor = "pink" | "yellow" | "green" | "red" | "lavender" | "amber";

const COLORS: Record<HighlightColor, string> = {
  pink: "var(--hl-pink)",
  yellow: "var(--hl-yellow)",
  green: "var(--hl-green)",
  red: "var(--hl-red)",
  lavender: "var(--hl-lavender)",
  amber: "var(--hl-amber)",
};

interface HighlightMarkProps {
  children: React.ReactNode;
  color?: HighlightColor;
  delay?: number;
  className?: string;
}

export default function HighlightMark({
  children,
  color = "yellow",
  delay = 0,
  className = "",
}: HighlightMarkProps) {
  const bg = COLORS[color];

  return (
    <motion.span
      initial={{ backgroundSize: "0% 92%" }}
      whileInView={{ backgroundSize: "100% 92%" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        backgroundImage: `linear-gradient(${bg}, ${bg})`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "0 88%",
      }}
      className={`box-decoration-clone px-[0.18em] text-charcoal [-webkit-box-decoration-break:clone] ${className}`}
    >
      {children}
    </motion.span>
  );
}
