"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

interface ImageSlotProps {
  src?: string;
  alt: string;
  label?: string;
  className?: string;
  priority?: boolean;
}

export default function ImageSlot({
  src,
  alt,
  label,
  className = "",
  priority = false,
}: ImageSlotProps) {
  const [broken, setBroken] = useState(false);
  const showPlaceholder = !src || broken;

  if (showPlaceholder) {
    return (
      <div
        className={`flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-charcoal/10 bg-cream-dark ${className}`}
      >
        <div className="mb-2 h-10 w-10 rounded-full bg-highlight-yellow/60" />
        <p className="text-sm font-medium text-charcoal/40">
          {label ?? "Add image to public/images/"}
        </p>
        <p className="mt-1 text-xs text-charcoal/25">{alt}</p>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        className="object-cover"
        onError={() => setBroken(true)}
      />
    </motion.div>
  );
}
