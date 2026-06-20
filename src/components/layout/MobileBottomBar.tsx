"use client";

import { CALENDLY_URL } from "@/constants/copy";

/** Sticky bottom CTAs on phone — sits above safe area */
export default function MobileBottomBar() {
  return (
    <div className="mobile-bottom-bar fixed inset-x-0 bottom-0 z-[180] border-t border-charcoal/[0.08] bg-cream/95 p-3 backdrop-blur-lg md:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <a
          href="#waitlist"
          onClick={(e) => {
            e.preventDefault();
            document.querySelector("#waitlist")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="flex flex-1 items-center justify-center rounded-full bg-charcoal py-3.5 text-sm font-bold text-cream"
        >
          Join waitlist
        </a>
        <a
          href={CALENDLY_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-1 items-center justify-center rounded-full border border-charcoal/10 bg-white py-3.5 text-sm font-bold text-charcoal"
        >
          Book demo
        </a>
      </div>
    </div>
  );
}
