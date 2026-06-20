import Link from "next/link";
import { DOC_PAGES } from "@/constants/docs";

function renderMarkdown(source: string) {
  const lines = source.split("\n");
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith("```")) {
      const lang = line.slice(3).trim();
      const block: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        block.push(lines[i]);
        i++;
      }
      i++;
      nodes.push(
        <pre
          key={key++}
          className="my-5 overflow-x-auto rounded-xl bg-[#0a1528] p-5 font-mono text-xs leading-relaxed text-[#93c5fd]"
          data-lang={lang || undefined}
        >
          {block.join("\n")}
        </pre>
      );
      continue;
    }

    if (line.startsWith("# ")) {
      i++;
      continue;
    }

    if (line.startsWith("## ")) {
      nodes.push(
        <h2
          key={key++}
          className="mb-4 mt-10 border-l-4 border-[var(--hl-yellow)] pl-4 text-xl font-extrabold tracking-[-0.02em] text-charcoal first:mt-0"
        >
          {line.slice(3)}
        </h2>
      );
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      nodes.push(
        <h3 key={key++} className="mb-2 mt-8 text-base font-bold text-charcoal">
          {line.slice(4)}
        </h3>
      );
      i++;
      continue;
    }

    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].startsWith("|")) {
        tableLines.push(lines[i]);
        i++;
      }
      const rows = tableLines
        .filter((r) => !/^\|[\s\-:|]+\|$/.test(r))
        .map((r) =>
          r
            .split("|")
            .slice(1, -1)
            .map((c) => c.trim())
        );
      if (rows.length) {
        nodes.push(
          <div key={key++} className="my-5 overflow-x-auto rounded-xl border border-charcoal/[0.08]">
            <table className="w-full min-w-[480px] border-collapse text-sm">
              <thead>
                <tr className="bg-[var(--hl-yellow)]/30">
                  {rows[0].map((cell, ci) => (
                    <th key={ci} className="px-4 py-3 text-left font-bold text-charcoal">
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.slice(1).map((row, ri) => (
                  <tr key={ri} className="border-t border-charcoal/[0.06] even:bg-cream/50">
                    {row.map((cell, ci) => (
                      <td key={ci} className="px-4 py-3 text-charcoal/70">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      continue;
    }

    if (line.startsWith("- ") || line.startsWith("* ")) {
      const items: string[] = [];
      while (i < lines.length && (lines[i].startsWith("- ") || lines[i].startsWith("* "))) {
        items.push(lines[i].slice(2));
        i++;
      }
      nodes.push(
        <ul key={key++} className="my-4 space-y-2 pl-0">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex gap-2.5 text-sm leading-relaxed text-charcoal/70 before:mt-2 before:h-1.5 before:w-1.5 before:shrink-0 before:rounded-full before:bg-[var(--hl-pink)] before:content-['']"
            >
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
      continue;
    }

    if (line.trim() === "---") {
      nodes.push(<hr key={key++} className="my-8 border-charcoal/[0.08]" />);
      i++;
      continue;
    }

    if (line.trim() === "") {
      i++;
      continue;
    }

    nodes.push(
      <p key={key++} className="my-3 text-[15px] leading-[1.7] text-charcoal/70">
        {line}
      </p>
    );
    i++;
  }

  return nodes;
}

export function MarkdownArticle({ content }: { content: string }) {
  return <article className="max-w-none">{renderMarkdown(content)}</article>;
}

export function DocsNav({ currentSlug }: { currentSlug?: string }) {
  return (
    <nav className="mb-8 flex flex-wrap gap-2 border-b border-charcoal/[0.06] pb-6 md:hidden">
      <Link
        href="/docs"
        className="rounded-full border border-charcoal/10 px-3 py-1 text-xs font-semibold text-charcoal/50"
      >
        All docs
      </Link>
      {DOC_PAGES.filter((d) => d.slug === currentSlug).map((doc) => (
        <span key={doc.slug} className="rounded-full bg-charcoal px-3 py-1 text-xs font-semibold text-cream">
          {doc.title}
        </span>
      ))}
    </nav>
  );
}
