# LifeTap — agent notes

Launch marketing site. Read `README.md` and `docs/` before making changes.

## Conventions

- **Font**: Poppins only — no extra display/mono fonts
- **Copy**: Short. Edit `src/constants/` not scattered strings
- **Images**: `public/images/` — see `public/images/README.md`
- **Colors**: CSS vars in `globals.css` — warm cream, amber accent, Ditto highlights
- **Scope**: Minimal diffs. Don't re-add removed sections without asking

## Key paths

| What | Where |
|------|-------|
| Page order | `src/app/page.tsx` |
| Site copy | `src/constants/copy.ts` |
| Image paths | `src/constants/images.ts` |
| Waitlist API | `src/app/api/waitlist/route.ts` |

## Stack

Next.js App Router · Tailwind 4 · Framer Motion · GSAP · Lenis

@AGENTS.md
