import "server-only";
import fs from "fs";
import path from "path";
import { DOC_PAGES, type DocSlug } from "@/constants/docs";

const CONTENT_DIR = path.join(process.cwd(), "content");

export function getDocSlugs() {
  return DOC_PAGES.map((d) => d.slug);
}

export function getDocMeta(slug: string) {
  return DOC_PAGES.find((d) => d.slug === slug);
}

export function getDocContent(slug: DocSlug) {
  const meta = getDocMeta(slug);
  if (!meta) return null;

  const filePath = path.join(CONTENT_DIR, meta.file);
  if (!fs.existsSync(filePath)) return null;

  return {
    ...meta,
    content: fs.readFileSync(filePath, "utf8"),
  };
}

export function getAllDocs() {
  return DOC_PAGES.map((meta) => {
    const filePath = path.join(CONTENT_DIR, meta.file);
    const exists = fs.existsSync(filePath);
    let excerpt = "";
    if (exists) {
      const raw = fs.readFileSync(filePath, "utf8");
      excerpt = raw.replace(/^#.+$/m, "").trim().slice(0, 160).replace(/\n/g, " ");
    }
    return { ...meta, exists, excerpt };
  });
}
