"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import { WAITLIST_PERKS } from "@/constants/copy";

export default function WaitlistCTA() {
  const [done, setDone] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const email = new FormData(e.currentTarget).get("email") as string;

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to join");
      }

      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="section-pad bg-charcoal text-cream">
      <div className="mx-auto max-w-xl text-center">
        <ScrollReveal>
          <HighlightHeadline
            as="h2"
            className="heading-section text-cream"
            segments={[
              { text: "Be first when " },
              { text: "it matters.", highlight: "yellow" },
            ]}
          />
          <p className="mt-5 text-lg text-cream/45">Shipping to waitlist first.</p>
        </ScrollReveal>

        <ScrollReveal delay={100} className="mt-8 flex flex-wrap justify-center gap-2">
          {WAITLIST_PERKS.map((p, i) => (
            <span
              key={p}
              className="rounded-full px-3 py-1.5 text-xs font-bold text-charcoal"
              style={{
                background:
                  i === 0 ? "var(--hl-pink)" : i === 1 ? "var(--hl-yellow)" : "var(--hl-green)",
              }}
            >
              {p}
            </span>
          ))}
        </ScrollReveal>

        <AnimatePresence mode="wait">
          {!done ? (
            <ScrollReveal delay={150} key="form">
              <form
                onSubmit={handleSubmit}
                className="mt-10 flex flex-col gap-2 sm:flex-row sm:overflow-hidden sm:rounded-full sm:border sm:border-cream/12 sm:bg-cream/6 sm:p-1"
              >
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="w-full rounded-full border border-cream/12 bg-cream/6 px-5 py-3.5 text-base outline-none placeholder:text-cream/30 sm:min-w-0 sm:flex-1 sm:border-0 sm:bg-transparent sm:py-3.5 sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full shrink-0 rounded-full bg-[var(--hl-yellow)] px-6 py-3.5 text-sm font-extrabold text-charcoal disabled:opacity-60 sm:w-auto"
                >
                  {loading ? "..." : "Join →"}
                </button>
              </form>
              {error && <p className="mt-3 text-sm text-red-300">{error}</p>}
            </ScrollReveal>
          ) : (
            <motion.div
              key="ok"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-10 rounded-2xl bg-cream/10 p-8"
            >
              <p className="text-lg font-bold">You&apos;re on the list.</p>
              <p className="mt-2 text-sm text-cream/45">We&apos;ll email before launch.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
