"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import MagneticButton from "@/components/ui/MagneticButton";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import HighlightMark from "@/components/ui/HighlightMark";
import { CALENDLY_URL } from "@/constants/copy";
import { IMAGES } from "@/constants/images";

interface HeroProps {
  animate?: boolean;
}

export default function Hero({ animate = true }: HeroProps) {
  if (!animate) return null;

  return (
    <section
      id="hero"
      className="section-pad relative overflow-hidden pt-28 sm:pt-32 md:pt-36"
    >
      <div className="pointer-events-none absolute -right-24 top-32 h-72 w-72 rounded-full bg-[var(--hl-lavender)] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute -left-16 bottom-20 h-56 w-56 rounded-full bg-[var(--hl-pink)] opacity-25 blur-3xl" />

      <div className="relative mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mb-8 flex justify-center"
        >
          <span className="eyebrow-pill">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--hl-yellow)]" />
            Hardware panic button
          </span>
        </motion.div>

        <HighlightHeadline
          as="h1"
          className="heading-display text-charcoal"
          delay={0.12}
          segments={[
            { text: "Press, " },
            { text: "locate, ", highlight: "pink" },
            { text: "alert ", highlight: "yellow" },
            { text: "help.", highlight: "green" },
          ]}
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.55 }}
          className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-charcoal-muted"
        >
          GPS sent via SMS the instant you press.{" "}
          <HighlightMark color="green" delay={0.65}>
            No app. No unlock.
          </HighlightMark>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.65 }}
          className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-3"
        >
          <MagneticButton href="#waitlist" variant="primary" size="lg" className="justify-center">
            Join waitlist{" "}
            <span className="highlight-yellow rounded px-1 font-extrabold text-charcoal">Free</span>
          </MagneticButton>
          <MagneticButton href={CALENDLY_URL} variant="secondary" size="lg" external className="justify-center">
            Book a demo
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-16 max-w-4xl"
      >
        <div className="overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-white shadow-[0_20px_60px_rgba(10,10,10,0.1)]">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={IMAGES.hero}
              alt="LifeTap hardware blueprint — system layout"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
          <div className="flex items-center justify-between border-t border-charcoal/[0.06] px-5 py-3">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-charcoal/40">
              Rev 1.0 · Field prototype
            </span>
            <span className="text-xs font-semibold text-charcoal/55">Blueprint preview</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
