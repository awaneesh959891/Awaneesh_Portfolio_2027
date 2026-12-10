# Portfolio Studio — Animated React Portfolio & Full Admin CMS

A modern, motion-rich portfolio web application built with **React 19, TypeScript, Tailwind CSS v4, Framer Motion, Vite, and an Express API backend** with local JSON persistence, file uploads, visitor analytics, and a password-protected **Admin Dashboard Studio** (`/admin`) that lets you customize everything in the website without touching code.

## Quick Start

```bash
# Start full-stack dev server (frontend HMR + API on one port)
npm run dev

# Build for production
npm run build

# Run production server
npm run start
```

Open:
- **Public Portfolio:** http://localhost:3000
- **Admin Dashboard:** http://localhost:3000/admin
  - Default password: `admin123` (or set `ADMIN_PASSWORD` env var; can also be changed inside **Admin → Backup & Security**)

## What You Can Modify in `/admin`

- **Theme, Motion & Layout:** 6 one-click visual presets, custom primary/secondary accent color pickers, dark/light mode, typography pairings, corner radius, glass blur strength, animation intensity (`full` / `subtle` / `minimal`), magnetic cursor toggle, ambient aurora toggle, and full section visibility & reordering.
- **Site Identity & Socials:** Brand name, logo upload, page title, SEO description, navbar CTA, footer copy, and unlimited social links.
- **Hero, Stats & About:** Availability status badge, display headline, rotating typewriter roles, CTAs, portrait upload or live code showcase card, scrolling tech marquee items, animated KPI counters, bio paragraphs, avatar upload, and highlight cards.
- **Resume PDF Manager:** Dedicated tab to **Add**, **Update/Replace** (auto-deletes old file), **Preview inline**, **Download**, or **Delete** your PDF resume—automatically activating Download Resume buttons across your Hero and About sections.
- **Projects & Case Studies:** Full CRUD with cover image uploads, category filtering, metrics badges, Challenge / Architecture / Impact case study modals, tech stack tags, Live & GitHub links, and reordering.
- **Skills & Tech Stack:** Disciplines/categories CRUD + animated proficiency meters.
- **Experience & Education:** Scroll-linked glowing career timeline + education/certifications CRUD.
- **Services & Testimonials:** Capabilities bento cards + rated client/leader testimonials with avatar uploads.
- **Articles / Blog & Contact:** Publish/draft articles with an integrated article reader modal + customize contact form copy.
- **Inbox & Analytics:** Live contact form inbox (read/unread, star, delete, reply) + 7-day traffic & project-click telemetry.
- **Backup & Security:** Export/import full `portfolio.json`, factory reset, and salted scrypt admin password management.

## Data Files

Runtime data is stored locally on disk (no database setup required):
- `data/portfolio.json` — Complete live site content & theme config
- `data/messages.json` — Contact form submissions
- `data/analytics.json` — Page view & project click stats
- `data/auth.json` — Salted scrypt admin password hash & HMAC session secret
- `uploads/` — Uploaded portraits, project screenshots, and Resume PDFs
