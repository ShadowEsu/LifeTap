import Link from "next/link";
import Image from "next/image";
import { DocsShell } from "@/components/docs/DocsShell";
import { DOC_PAGES } from "@/constants/docs";

export default function DocsIndexPage() {
  return (
    <DocsShell fullWidth>
      <div className="grid gap-4 sm:grid-cols-2">
        {DOC_PAGES.map((doc) => (
          <Link
            key={doc.slug}
            href={`/docs/${doc.slug}`}
            className="group overflow-hidden rounded-2xl border border-charcoal/[0.06] bg-cream/50 transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(10,10,10,0.08)]"
          >
            <div className="relative h-36 overflow-hidden" style={{ background: doc.accent }}>
              <Image
                src={doc.image}
                alt={doc.title}
                fill
                className="object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width:768px) 100vw, 400px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              <span
                className="absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.1em] text-white"
                style={{ background: doc.accentDark }}
              >
                {doc.category}
              </span>
            </div>
            <div className="p-5">
              <h2 className="text-lg font-extrabold text-charcoal group-hover:underline">{doc.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-charcoal/55">{doc.summary}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {doc.highlights.slice(0, 3).map((h) => (
                  <span key={h} className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-charcoal/50">
                    {h}
                  </span>
                ))}
              </div>
              <p className="mt-3 text-xs font-semibold text-charcoal/35">{doc.readTime} →</p>
            </div>
          </Link>
        ))}
      </div>
    </DocsShell>
  );
}
