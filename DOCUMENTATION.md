# LuxeCircle — Production Documentation

| Item | Value |
|------|--------|
| **Brand** | LuxeCircle |
| **Live** | https://luxecircle.in · https://www.luxecircle.in |
| **Vercel alias** | https://luxecircle.vercel.app |
| **Repo** | https://github.com/scrol/luxecircle |
| **Stack** | Next.js 14 · React 18 · TypeScript · Tailwind · Prisma · Jose (JWT) · Zod |
| **GitHub** | `scrol` |
| **Vercel** | `aravind-vumoniccoms-projects` / `luxecircle` |

---

## 1. Product positioning (Apple PM brief)

**One-liner:** AI-vetted homes and investments across India and Sri Lanka.

**Hero composition (first viewport):** Brand name → one short headline (“Buy with clarity.”) → one supporting sentence → one CTA group → full-bleed photography. No pills, badges, or stat strips on the hero.

**Markets**

| Country | Intent |
|---------|--------|
| India (Goa only) | Investment apartments; below-market ₹/sq ft; yield + lifestyle |
| Sri Lanka | Retirement living + growth investing (inventory opens as diligence clears) |

**Featured asset:** LuxeCircle · Chapora Riverside — ₹13k/sq ft vs ~₹18k+ comps, 9–12 month possession.

**Trust language:** Indicative estimates only; independent diligence required (footer + Terms).

---

## 2. Architecture

```
Browser
  └── Next.js App Router
        ├── Server Components (home, markets, listings, projects)
        ├── Prisma → Neon Postgres (durable CMS + leads)
        ├── API routes: auth, projects CRUD, contact leads
        └── Middleware: JWT cookie gate on /admin/*
```

### Auth

- Login: `POST /api/auth/login` → httpOnly cookie `lc_session` (7d, Jose HS256)
- Logout: `POST /api/auth/logout`
- Password: bcrypt hash in `AdminUser` (seeded from `ADMIN_PASSWORD`)
- **Never** store credentials in client JS or localStorage
- Middleware redirects unauthenticated users from `/admin/*` (except `/admin/login`)

### CMS

- Projects live in Prisma `Project` (JSON columns for nested arrays/objects)
- Public pages call `lib/server/projects.ts` (seed fallback if DB unavailable)
- Admin UI uses `/api/projects` with session cookie

### Leads

- `POST /api/contact` validates with Zod, writes `Lead`, optional SMTP to `LEADS_INBOX`
- UI still offers WhatsApp handoff after successful submit

---

## 3. Local development

```bash
cp .env.example .env
# set AUTH_SECRET (≥16 chars) and ADMIN_PASSWORD (≥8)
npm install
npm run db:setup    # prisma db push + seed
npm run dev
```

| Script | Purpose |
|--------|---------|
| `npm run dev` | Dev server |
| `npm run dev:clean` | Clear `.next` then dev |
| `npm run db:setup` | Schema + seed |
| `npm run build` | generate + db push + seed + next build |

**Do not** run `next build` while `next dev` is writing to `.next` — corrupt caches cause CSS/JS 404s. Fix with `npm run dev:clean`.

Default seed admin (override via `.env`):

- Email: `ADMIN_EMAIL`
- Password: `ADMIN_PASSWORD`

---

## 4. Environment variables

See `.env.example`. Critical for production:

| Variable | Role |
|----------|------|
| `DATABASE_URL` | Neon Postgres pooled URL (production) |
| `DATABASE_URL_DIRECT` | Neon direct URL (optional; migrations) |
| `AUTH_SECRET` | JWT signing secret |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Seeded admin bootstrap |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (`https://luxecircle.in`) |
| `NEXT_PUBLIC_BRAND_EMAIL` / `WHATSAPP` | Public contact |
| `SMTP_*` / `LEADS_INBOX` | Optional lead email |

### Production database

Durable **Neon Postgres** is provisioned and connected via `DATABASE_URL` on Vercel (production + preview).

- Schema + seed run on deploy (`prisma db push` + seed).
- **Claim the DB** into a Neon account so it does not expire (claimable DBs last ~72 hours until claimed):  
  https://neon.new/database/d9f2ba3c-ab83-497e-8aa1-cfe4c74668ae

Until claimed, treat the connection as temporary. After claiming, connection strings remain valid under your Neon Free plan.

---

## 5. Hosting & DNS

### Vercel

- Project: `luxecircle`
- Deploy: `vercel --prod` (GitHub auto-deploy still needs Login Connection to `scrol`)
- Domains attached: `luxecircle.in`, `www.luxecircle.in`

### GoDaddy DNS (live)

| Type | Host | Value |
|------|------|--------|
| A | `@` | `76.76.21.21` |
| CNAME | `www` | `cname.vercel-dns.com` |

**Locked apex A records:** usually Domain Forwarding. Remove forwarding first, then set the Vercel A record. NS/SOA rows are always locked in the DNS table.

Local DNS caches may lag up to ~1 hour after changes.

---

## 6. Routes

| Route | Notes |
|-------|--------|
| `/` | Brand-led home |
| `/india`, `/sri-lanka` | Market pages |
| `/listings` | Server-filtered inventory |
| `/projects/chapora-river`, `/projects/[slug]` | Project detail (SSR) |
| `/how-ai-vetting-works`, `/investment-thesis` | Narrative |
| `/contact`, `/privacy`, `/terms` | Desk + legal |
| `/admin/*` | Secured CMS |
| `/properties*` | Redirects → `/listings` |

---

## 7. Design system

- **Fonts:** Fraunces (display) + Manrope (body) — not Inter
- **Palette:** cool stone background, ink foreground, muted brass primary
- **Hero:** full-bleed image + slow ken-burns + fade-up copy
- **Sections:** one job each; prefer border-top lists over card grids for “Why”
- **Country chooser:** full-bleed paired imagery (not card chrome)

---

## 8. Security checklist

- [x] Server session cookies (httpOnly)
- [x] Middleware on admin
- [x] No prefilled admin passwords in UI
- [x] Zod validation on auth + contact
- [x] Security headers (frame deny, nosniff, referrer)
- [ ] Rotate `ADMIN_PASSWORD` + WhatsApp demo number for real ops
- [x] Attach durable Postgres (Neon) before relying on admin writes in prod
- [ ] **Claim** Neon DB to a permanent account (link in §4)
- [ ] Add rate limiting / captcha on `/api/contact` under load
- [ ] Connect GitHub → Vercel for auto-deploy

---

## 9. Ops

```bash
git push origin main
vercel --prod          # until GitHub integration is connected
vercel domains inspect luxecircle.in
```

Milestone restore points: see **[VERSIONS.md](./VERSIONS.md)**. Current: `milestone/luxecircle-v2`. Legacy: `milestone/luxecircle-v1`.

---

*Updated August 2026 — production readiness pass: positioning, UI system, Prisma CMS, JWT admin, leads API, SEO/legal, DNS live.*
