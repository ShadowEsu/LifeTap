import Link from "next/link";
import { notFound } from "next/navigation";
import { MarkdownArticle } from "@/components/docs/MarkdownArticle";
import { DocsShell } from "@/components/docs/DocsShell";
import { getDocContent, getDocSlugs } from "@/lib/docs";

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDocContent(slug as Parameters<typeof getDocContent>[0]);
  if (!doc) notFound();

  return (
    <DocsShell slug={slug}>
      <MarkdownArticle content={doc.content} />
      <div className="mt-12 flex flex-wrap gap-3 border-t border-charcoal/[0.06] pt-8">
        <Link
          href="/"
          className="rounded-full bg-charcoal px-5 py-2.5 text-sm font-bold text-cream hover:bg-charcoal/90"
        >
          ← Back to site
        </Link>
        <Link
          href="/docs"
          className="rounded-full border border-charcoal/10 px-5 py-2.5 text-sm font-bold text-charcoal/60 hover:text-charcoal"
        >
          All docs
        </Link>
      </div>
    </DocsShell>
  );
}
