"use client";

import { motion } from "framer-motion";
import HighlightMark, { type HighlightColor } from "./HighlightMark";

export interface HighlightSegment {
  text: string;
  highlight?: HighlightColor;
}

interface HighlightHeadlineProps {
  segments: HighlightSegment[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
}

export default function HighlightHeadline({
  segments,
  as: Tag = "h1",
  className = "",
  delay = 0,
}: HighlightHeadlineProps) {
  let highlightIndex = 0;

  return (
    <Tag className={className}>
      {segments.map((seg, i) => {
        const content = (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.65,
              delay: delay + i * 0.08,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline"
          >
            {seg.highlight ? (
              <HighlightMark color={seg.highlight} delay={delay + 0.2 + highlightIndex++ * 0.12}>
                {seg.text}
              </HighlightMark>
            ) : (
              seg.text
            )}
          </motion.span>
        );
        return content;
      })}
    </Tag>
  );
}
