import Link from "next/link";
import { CALENDLY_URL } from "@/constants/copy";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-charcoal px-5 py-8 md:px-12">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 text-xs text-cream/35">
        <span className="font-semibold text-cream/50">LifeTap</span>
        <span>© 2026 LifeTap Technologies</span>
        <div className="flex flex-wrap gap-6">
          <Link href="/docs" className="hover:text-cream/60">
            Docs
          </Link>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cream/60"
          >
            Book a demo
          </a>
          <a href="#waitlist" className="hover:text-cream/60">
            Waitlist
          </a>
        </div>
      </div>
    </footer>
  );
}
