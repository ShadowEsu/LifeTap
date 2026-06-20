"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

interface MagneticButtonProps {
  href: string;
  variant?: "primary" | "secondary" | "dark" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  className?: string;
  external?: boolean;
}

const styles = {
  primary: "bg-charcoal text-cream hover:bg-charcoal/90 shadow-[0_4px_24px_rgba(10,10,10,0.18)]",
  secondary: "bg-cream-dark text-charcoal hover:bg-[#e8e4dc] border border-charcoal/[0.08]",
  dark: "bg-charcoal text-cream hover:bg-charcoal/90",
  ghost: "bg-transparent text-charcoal/55 hover:text-charcoal",
};

const sizes = {
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-3 text-sm",
  lg: "px-7 py-3.5 text-sm md:text-base",
};

export default function MagneticButton({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  external = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [t, setT] = useState({ x: 0, y: 0 });

  const onClick = (e: React.MouseEvent) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={(e) => {
        const r = ref.current?.getBoundingClientRect();
        if (!r) return;
        setT({
          x: (e.clientX - r.left - r.width / 2) * 0.18,
          y: (e.clientY - r.top - r.height / 2) * 0.18,
        });
      }}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      animate={{ x: t.x, y: t.y }}
      transition={{ type: "spring", stiffness: 220, damping: 22 }}
      className={`inline-flex items-center gap-2 rounded-full font-bold transition-colors ${styles[variant]} ${sizes[size]} ${className}`}
    >
      {children}
      {variant !== "ghost" && (
        <svg width="14" height="12" viewBox="0 0 14 12" fill="none" aria-hidden>
          <path
            d="M1 6h12M8.5 1.5L13 6l-4.5 4.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </motion.a>
  );
}

export function HeroButtonPress({ onPress }: { onPress?: () => void }) {
  return (
    <div
      data-hero-button
      onClick={onPress}
      className="flex h-[140px] w-[140px] cursor-pointer flex-col items-center justify-center gap-1 rounded-full bg-[radial-gradient(circle_at_36%_30%,#F5A96C,#E27B3C_42%,#B85A1A_80%)] animate-button-glow select-none md:h-[158px] md:w-[158px]"
    >
      <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-white/60">Press</span>
    </div>
  );
}
