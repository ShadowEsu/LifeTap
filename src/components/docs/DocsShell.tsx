import Link from "next/link";
import Image from "next/image";
import YCBadge from "@/components/ui/YCBadge";
import { CALENDLY_URL, YC_BADGE } from "@/constants/copy";
import { DOC_PAGES, getDocMeta } from "@/constants/docs";

export function DocsShell({
  children,
  slug,
  fullWidth = false,
}: {
  children: React.ReactNode;
  slug?: string;
  fullWidth?: boolean;
}) {
  const meta = slug ? getDocMeta(slug) : null;

  return (
    <div className="min-h-screen bg-[#f3f0ea]">
      {/* Top bar */}
      <div className="border-b border-charcoal/[0.06] bg-cream">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-10">
          <div className="flex items-center gap-2.5">
            <YCBadge size="md" />
            <p className="hidden text-xs font-semibold text-charcoal/70 sm:block">
              {YC_BADGE.label}
              <span className="mx-1.5 text-charcoal/25">·</span>
              {YC_BADGE.batch}
            </p>
            <p className="text-xs font-semibold text-charcoal/70 sm:hidden">YC W26</p>
          </div>
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-charcoal hover:text-charcoal/70"
          >
            Book a demo →
          </a>
        </div>
      </div>

      {/* Doc hero band */}
      {meta ? (
        <div
          className="relative overflow-hidden border-b border-charcoal/[0.06]"
          style={{ background: `linear-gradient(135deg, ${meta.accent} 0%, ${meta.accent}cc 40%, #f9f8f3 100%)` }}
        >
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-6 px-4 py-8 sm:px-5 sm:py-10 md:grid-cols-2 md:gap-8 md:px-10 md:py-14">
            <div>
              <Link href="/" className="text-xs font-bold uppercase tracking-[0.12em] text-charcoal/45 hover:text-charcoal">
                ← LifeTap
              </Link>
              <p
                className="mt-4 inline-block rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em]"
                style={{ background: "rgba(255,255,255,0.55)", color: meta.accentDark }}
              >
                {meta.category}
              </p>
              <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-charcoal">
                {meta.title}
              </h1>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-charcoal/65">{meta.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {meta.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-full bg-white/70 px-3 py-1 text-xs font-bold text-charcoal shadow-sm"
                  >
                    {h}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs font-medium text-charcoal/40">{meta.readTime}</p>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-charcoal/[0.08] bg-white shadow-[0_20px_60px_rgba(10,10,10,0.12)]">
              <Image src={meta.image} alt={meta.title} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
            </div>
          </div>
        </div>
      ) : (
        <div className="border-b border-charcoal/[0.06] bg-gradient-to-br from-[#ffdd33]/30 via-[#f5c4cc]/20 to-cream">
          <div className="mx-auto max-w-6xl px-5 py-12 md:px-10">
            <Link href="/" className="text-xs font-bold uppercase tracking-[0.12em] text-charcoal/45 hover:text-charcoal">
              ← LifeTap
            </Link>
            <h1 className="mt-4 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-[-0.03em] text-charcoal">
              Documentation
            </h1>
            <p className="mt-3 max-w-xl text-base text-charcoal/60">
              Hardware guides, architecture, roadmap, and deployment notes for investors and technical reviewers.
            </p>
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-10 md:grid-cols-[220px_1fr] md:px-10 md:py-12">
        {/* Sidebar — horizontal scroll on phone */}
        <aside className="md:sticky md:top-6 md:self-start">
          <p className="mb-3 hidden text-[10px] font-extrabold uppercase tracking-[0.16em] text-charcoal/35 md:block">
            Pages
          </p>
          <nav className="-mx-1 flex gap-2 overflow-x-auto pb-1 md:mx-0 md:flex-col md:overflow-visible md:pb-0">
            {DOC_PAGES.map((doc) => {
              const active = doc.slug === slug;
              return (
                <Link
                  key={doc.slug}
                  href={`/docs/${doc.slug}`}
                  className={`shrink-0 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all md:shrink md:px-3 ${
                    active
                      ? "bg-charcoal text-cream shadow-md"
                      : "bg-white text-charcoal/50 hover:text-charcoal md:bg-transparent md:hover:bg-white md:hover:shadow-sm"
                  }`}
                >
                  {doc.title}
                </Link>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        {fullWidth ? (
          <div className="min-w-0 md:col-span-1">{children}</div>
        ) : (
          <div className="min-w-0 rounded-2xl border border-charcoal/[0.06] bg-white p-4 shadow-[0_12px_40px_rgba(10,10,10,0.06)] sm:p-6 md:p-10">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
