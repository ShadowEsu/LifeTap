"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface SplitRevealProps {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
  splitBy?: "word" | "char";
}

export default function SplitReveal({
  text,
  className = "",
  delay = 0,
  as: Tag = "h1",
  splitBy = "word",
}: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const parts = splitBy === "word" ? text.split(" ") : text.split("");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = el.querySelectorAll("[data-split]");
    spans.forEach((span, i) => {
      (span as HTMLElement).style.transitionDelay = `${delay + i * 0.04}s`;
    });
  }, [delay, parts.length]);

  return (
    <Tag ref={ref as React.RefObject<HTMLHeadingElement>} className={className}>
      {parts.map((part, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            data-split
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.75,
              delay: delay + i * 0.04,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-block"
          >
            {part}
            {splitBy === "word" && i < parts.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
