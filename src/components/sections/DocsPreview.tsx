import Link from "next/link";
import Image from "next/image";
import ScrollReveal from "@/components/ui/ScrollReveal";
import HighlightHeadline from "@/components/ui/HighlightHeadline";
import { DOC_PAGES } from "@/constants/docs";

export default function DocsPreview() {
  return (
    <section id="docs" className="section-pad border-t border-charcoal/[0.06] bg-cream-dark">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <span className="eyebrow-pill mb-6">Documentation</span>
          <HighlightHeadline
            as="h2"
            className="heading-section max-w-xl text-charcoal"
            segments={[
              { text: "Read the " },
              { text: "build docs.", highlight: "lavender" },
            ]}
          />
          <p className="mt-5 max-w-lg text-lg text-charcoal-muted">
            Hackathon guide, roadmap, architecture — with images and full technical detail.
          </p>
        </ScrollReveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DOC_PAGES.map((doc, i) => (
            <ScrollReveal key={doc.slug} delay={50 + i * 30}>
              <Link
                href={`/docs/${doc.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-charcoal/[0.06] bg-white shadow-[0_8px_30px_rgba(10,10,10,0.05)] transition-transform hover:-translate-y-0.5"
              >
                <div className="relative h-32 overflow-hidden" style={{ background: doc.accent }}>
                  <Image
                    src={doc.image}
                    alt={doc.title}
                    fill
                    className="object-cover opacity-85 transition-transform duration-500 group-hover:scale-[1.04]"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                  <span
                    className="absolute bottom-2 left-2 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-white"
                    style={{ background: doc.accentDark }}
                  >
                    {doc.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-extrabold text-charcoal">{doc.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/50">{doc.summary}</p>
                  <span className="mt-4 text-xs font-bold text-charcoal/35 group-hover:text-charcoal">
                    {doc.readTime} →
                  </span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
