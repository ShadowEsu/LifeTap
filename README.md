# LifeTap Website

Public launch site for **LifeTap** — a hardware panic button that sends GPS coordinates via SMS on one press.

Built for Y Combinator outreach, investor demos, waitlist signups, and product documentation.

## Features

- Scroll-driven **Two Futures** story (with / without LifeTap)
- Hardware prototype section with specs, blueprints, and architecture diagrams
- Crisis stats, SMS mockup, and 911 comparison table
- Docs hub (`/docs`) with hackathon guide, architecture, and roadmap
- Waitlist API stub, Calendly demo booking, mobile-first nav

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** + **GSAP ScrollTrigger** + **Lenis**
- **Poppins** via `next/font`

## Quick start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | ESLint |

## Project structure

```
lifetap_website/
├── content/              # Markdown source for docs pages
├── docs/                 # Internal project documentation
├── public/images/        # Hero, prototype blueprints, OG image
├── src/
│   ├── app/              # Routes, layout, API, docs
│   ├── components/
│   │   ├── layout/       # Nav, footer, smooth scroll
│   │   ├── sections/     # Homepage sections
│   │   └── ui/           # Reusable UI pieces
│   ├── constants/        # Copy, stats, image paths
│   ├── lib/              # Utilities
│   └── types/            # Shared TypeScript types
└── .env.example          # Environment template
```

## Environment variables

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (OG tags, sitemap) |

See `.env.example` for waitlist provider placeholders (Resend, Supabase, webhook).

## Waitlist API

`POST /api/waitlist` with `{ "email": "..." }` — stub ready for your email provider or database.

## Docs

- Live docs: `/docs` on the site
- [Architecture](./docs/ARCHITECTURE.md)
- [Assets guide](./docs/ASSETS.md)
- [Content & copy](./docs/CONTENT.md)
- [Deployment](./docs/DEPLOYMENT.md)
- [Roadmap](./docs/ROADMAP.md)

## Deploy from GitHub

This repo is ready to host. **Recommended: Vercel** (free, built for Next.js).

1. Push this repo to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository**.
3. Select **LifeTap-Website** → Deploy (defaults work).
4. In Vercel → **Settings → Environment Variables**, add:
   ```
   NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
   ```
5. Redeploy. Your site is live.

GitHub Actions runs `npm run build` on every push to `main` so broken builds are caught before deploy.

**Note:** GitHub Pages alone does not support this app (Next.js API routes + server features). Use Vercel, Netlify, or any Node.js host.

See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) for custom domains and waitlist setup.

## Push to GitHub

```bash
gh auth login
./scripts/publish-github.sh
```

Or manually:

```bash
git remote add origin git@github.com:YOUR_USERNAME/LifeTap-Website.git
git push -u origin main
```

## Deploy (other hosts)

## License

All rights reserved — LifeTap Technologies © 2026
