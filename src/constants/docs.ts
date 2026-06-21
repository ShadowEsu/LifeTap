export const DOC_PAGES = [
  {
    slug: "hackathon-guide",
    title: "Hackathon Guide",
    description: "Full hardware list, wiring, software stack, and Twilio SMS integration.",
    file: "hackathon-guide.md",
    accent: "#d4edba",
    accentDark: "#3e6b15",
    category: "Hardware & build",
    readTime: "12 min read",
    image: "/images/prototype/system-blueprint.png",
    highlights: ["$80 BOM", "Twilio SMS", "Satellite GPS", "8+ hr battery"],
    summary:
      "Step-by-step guide for the field prototype: Arduino Uno Q, 10,000 mAh main power, GPS module, emergency button, buzzer, and Twilio pipeline that sends coordinates on one press.",
  },
  {
    slug: "architecture",
    title: "Architecture",
    description: "Page flow, component layers, motion, and waitlist data path.",
    file: "ARCHITECTURE.md",
    accent: "#dac3df",
    accentDark: "#6b4f7a",
    category: "Engineering",
    readTime: "4 min read",
    image: "/images/prototype/circuit-wiring.png",
    highlights: ["Next.js 16", "GSAP scroll", "Lenis", "API stub"],
    summary:
      "How the launch site is structured — loader, scroll-pinned sections, constants-driven copy, and the waitlist POST flow.",
  },
  {
    slug: "roadmap",
    title: "Roadmap",
    description: "What's shipped, what's next, and later milestones.",
    file: "ROADMAP.md",
    accent: "#ffdd33",
    accentDark: "#8a6d00",
    category: "Product",
    readTime: "3 min read",
    image: "/images/prototype/emergency-button-mechanical.png",
    highlights: ["Waitlist live", "Prototype v1", "Docs published", "YC W26"],
    summary:
      "Current launch status and what comes next: real product photos, Supabase waitlist, privacy page, and investor one-pager.",
  },
  {
    slug: "deployment",
    title: "Deployment",
    description: "Environment variables, build, and hosting notes.",
    file: "DEPLOYMENT.md",
    accent: "#f5c4cc",
    accentDark: "#8a4a55",
    category: "DevOps",
    readTime: "3 min read",
    image: "/images/prototype/components-blueprint-dark.png",
    highlights: ["Vercel", "env vars", "npm run build", "sitemap"],
    summary: "Build commands, environment setup, and how to ship the site to production.",
  },
  {
    slug: "content",
    title: "Content",
    description: "Copy conventions and where to edit site text.",
    file: "CONTENT.md",
    accent: "#ffdd33",
    accentDark: "#8a6d00",
    category: "Editorial",
    readTime: "2 min read",
    image: "/images/prototype/component-dimensions.png",
    highlights: ["src/constants/", "Poppins", "Ditto highlights", "Short copy"],
    summary: "Where to edit headlines, stats, and section copy without touching components.",
  },
  {
    slug: "assets",
    title: "Assets",
    description: "Image folders and placeholder guidelines.",
    file: "ASSETS.md",
    accent: "#d4edba",
    accentDark: "#3e6b15",
    category: "Design",
    readTime: "2 min read",
    image: "/images/prototype/system-blueprint.png",
    highlights: ["public/images/", "hero · product · sms", "Blueprint PNGs", "OG image"],
    summary: "Image folder structure and which files to drop in for hero, product, SMS, and social previews.",
  },
] as const;

export type DocSlug = (typeof DOC_PAGES)[number]["slug"];

export function getDocMeta(slug: string) {
  return DOC_PAGES.find((d) => d.slug === slug);
}
