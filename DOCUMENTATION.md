# LuxeCircle — Full Project Documentation

Living reference for the LuxeCircle platform: product intent, architecture, routes, data model, admin CMS behaviour, local development, GitHub, Vercel hosting, and domain DNS.

| Item | Value |
|------|--------|
| **Brand** | LuxeCircle |
| **Repo** | https://github.com/scrol/luxecircle |
| **Production (Vercel alias)** | https://luxecircle.vercel.app |
| **Custom domain (live)** | https://luxecircle.in · https://www.luxecircle.in |
| **Stack** | Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Zustand · Radix/shadcn-style UI |
| **GitHub owner** | `scrol` |
| **Vercel team / project** | `aravind-vumoniccoms-projects` / `luxecircle` |
| **Milestone tag** | `milestone/luxecircle-v1` @ `daa22e2` |

---

## 1. Product overview

LuxeCircle is a marketing + listing site for **AI-vetted** real estate across two country markets:

| Country | Focus | Positioning |
|---------|--------|-------------|
| **India** | Goa only (North Goa / Siolim–Chapora) | Investment-grade apartments, below-market ₹/sq ft, yield + lifestyle |
| **Sri Lanka** | South Coast, Hill Country, Colombo | Retirement living **and** growth investing |

### Featured project (seed)

**LuxeCircle · Chapora Riverside** (`/projects/chapora-river`)

- Formerly positioned / redirected from legacy slug `sagrados`
- Location narrative: Siolim–Chapora riverside corridor
- Entry pricing framed at **₹13,000 / sq ft** vs market comps around **₹18,000+ / sq ft**
- Possession messaging: **9–12 months**
- Products: Studio (~450 sq ft) and 1BHK (~650 sq ft)
- Amenity story: Olympic-size pool, sunset decks, spa, pickleball, gated society, etc.

Brand contact placeholders in seed data:

- WhatsApp: `919876543210` (demo)
- Email: `invest@luxecircle.com`

---

## 2. Repository & accounts

### GitHub

- Remote: `origin` → `https://github.com/scrol/luxecircle.git`
- Default branch: `main`
- Homepage metadata on the repo points at `https://luxecircle.in`
- Public repository under the **scrol** GitHub account

Important commits:

| Commit | Meaning |
|--------|---------|
| `daa22e2` | Milestone: LuxeCircle platform + property detail screens (`milestone/luxecircle-v1`) |
| `8ceb95f` | Multi-country markets + full admin project CRUD |

To revert to the pre–multi-country milestone:

```bash
git checkout milestone/luxecircle-v1
```

### Vercel vs GitHub ownership nuance

Hosting and source live under **different accounts**:

- **Code** → GitHub `scrol`
- **Hosting** → Vercel team `aravind-vumoniccoms-projects` (project name `luxecircle`)

Local Vercel link metadata (gitignored under `.vercel/`):

- Project ID: `prj_8wr3D2voo6bt51geDhx8urJgOuBJ`
- Org/team ID: `team_pzc32nZbV0wzauPuZWrKAhB9`

**Git auto-deploy is not connected yet.** Linking `scrol/luxecircle` from Vercel failed until a GitHub Login Connection is added on the Vercel account:

- Docs: https://vercel.com/docs/accounts/create-an-account#login-methods-and-connections
- Until connected: deploy with CLI (`vercel --prod`) from a machine that is logged into the Vercel team

---

## 3. Hosting (Vercel)

### What is live

| Surface | URL | Status |
|---------|-----|--------|
| Vercel production alias | https://luxecircle.vercel.app | Live |
| Custom apex | https://luxecircle.in | Live — DNS → Vercel, HTTPS via Vercel |
| Custom www | https://www.luxecircle.in | Live — CNAME → `cname.vercel-dns.com` |

Framework detection: Next.js (`next build`, default output).

Images: `next.config.mjs` allows `images.unsplash.com` only via `remotePatterns`. Other remote image hosts will fail `next/image` unless added.

### Deploy (CLI)

Prerequisites: [Vercel CLI](https://vercel.com/docs/cli), logged into the correct team.

```bash
cd /path/to/luxury-real-estate-website   # or cloned luxecircle
vercel link          # if not already linked
vercel --prod        # production deploy
```

Useful commands:

```bash
vercel ls
vercel domains ls
vercel domains inspect luxecircle.in
vercel inspect <deployment-url>
```

### Domains already attached in Vercel

Both of these are attached to project `luxecircle`:

- `luxecircle.in`
- `www.luxecircle.in`

Both domains are attached to the Vercel project; certificates are issued by Vercel.

---

## 4. Custom domain DNS (luxecircle.in)

### Status (current)

DNS cutover to Vercel is **complete** (verified August 2026). Authoritative / public resolvers return:

| Host | Type | Value |
|------|------|--------|
| `luxecircle.in` (`@`) | **A** | `76.76.21.21` |
| `www.luxecircle.in` | **CNAME** | `cname.vercel-dns.com` |

HTTPS serves the Next.js app from Vercel (`server: Vercel`, HTTP 200).

### Registrar

- Domain: `luxecircle.in`
- Nameservers: GoDaddy `ns05.domaincontrol.com` / `ns06.domaincontrol.com` (DNS hosted at GoDaddy; **not** Vercel nameservers)
- Domains remain attached in Vercel project settings as `luxecircle.in` and `www.luxecircle.in`

### Canonical DNS records (keep these)

| Type | Name / Host | Value | Notes |
|------|-------------|--------|--------|
| **A** | `@` | `76.76.21.21` | Apex → Vercel |
| **CNAME** | `www` | `cname.vercel-dns.com` | www → Vercel |

Alternative: **A** for `www` → `76.76.21.21` also works.

### Migration history (what was replaced)

| Host | Previously | Replaced with |
|------|------------|----------------|
| Apex `@` | GoDaddy parking / forwarding IPs `15.197.225.128`, `3.33.251.168` | Vercel A `76.76.21.21` |
| `www` | Railway `sl58as9i.up.railway.app` | Vercel CNAME `cname.vercel-dns.com` |
| TXT | `_railway-verify.www` (Railway ownership) | Safe to delete if still present |

### GoDaddy nuance: locked Edit / Delete on `@` A records

In GoDaddy DNS, apex **A** (and **NS** / **SOA**) often show grayed-out Edit/Delete with a **?** tooltip.

- **NS / SOA** — always locked in the records table; change nameservers only under Domains → Nameservers if you intentionally move DNS.
- **Locked apex A pointing at `15.197…` / `3.33…`** — usually managed by **Domain Forwarding** or a connected GoDaddy product. Fix:
  1. Domains → `luxecircle.in` → remove **Forwarding** / disconnect parked or GoDaddy website product
  2. Refresh DNS — apex A becomes editable (or removable)
  3. Set **A** `@` → `76.76.21.21`
- **www CNAME** and custom TXT rows are normally editable without that step.

### Propagation & local cache

After DNS edits, public resolvers (e.g. `8.8.8.8`, `1.1.1.1`) and GoDaddy authoritative NS may show Vercel immediately, while a local machine can still resolve old IPs until TTL expires (often up to 1 hour) or the OS DNS cache is flushed.

Verify:

```bash
dig @ns05.domaincontrol.com +short luxecircle.in A          # expect 76.76.21.21
dig @8.8.8.8 +short www.luxecircle.in CNAME                 # expect cname.vercel-dns.com
curl -sI --resolve luxecircle.in:443:76.76.21.21 https://luxecircle.in | grep -i server
# expect: server: Vercel
```

### Optional: move nameservers to Vercel

Instead of editing records at GoDaddy, you can switch nameservers to:

- `ns1.vercel-dns.com`
- `ns2.vercel-dns.com`

Then manage DNS entirely in Vercel. Not required — current GoDaddy A/CNAME setup is sufficient.

---

## 5. Local development

### Requirements

- Node.js 18+ (project developed on Node 20)
- npm

### Commands

```bash
npm install
npm run dev          # http://localhost:3000
npm run build
npm start
npm run lint
npm run dev:clean    # rm -rf .next && next dev
```

Prefer **http://localhost:3000** when the default port is free.

### Critical nuance: do not build while `next dev` is running

Running `npm run build` while `npm run dev` is active can **corrupt `.next`**, which surfaces as CSS/JS **404s** and blank/broken pages.

Recovery:

```bash
# stop all Next processes on the ports you use
rm -rf .next
npm run dev
# or
npm run dev:clean
```

`.next` is gitignored; never commit it.

### Env files

No required `.env` for the current demo. Patterns like `.env*.local` are gitignored if you add secrets later.

---

## 6. Architecture

### High-level

```
Browser
  └── Next.js App Router (SSR/SSG pages + client islands)
        ├── Seed data: lib/luxecircle-data.ts, lib/countries-data.ts, lib/property-data.ts
        ├── Listings adapters: lib/listings.ts
        ├── Client store: lib/store.ts (Zustand + localStorage persist)
        └── Admin UI: app/admin/** (client auth gate)
```

There is **no backend database**, **no API routes for CMS**, and **no server-side session**. Admin login and project CRUD are **client-only**.

### Key libraries

| Concern | Library / location |
|---------|-------------------|
| Routing / UI | `app/**` |
| Global chrome | `components/site-shell.tsx`, `components/main-nav.tsx` |
| Listings UI | `components/luxecircle/**` |
| Property detail tabs | `components/property/property-detail-view.tsx` |
| Admin form | `components/admin/project-form.tsx` |
| Auth gate | `components/admin-auth-wrapper.tsx` |
| State | `lib/store.ts` (`luxecircle-storage`, persist version **4**) |
| Forms / validation helpers | `lib/project-form.ts`, react-hook-form + zod (deps present) |
| Styling | Tailwind + `app/globals.css` + `components/ui/*` |

### Data flow (important)

1. **Seed projects** live in `lib/luxecircle-data.ts` (`PROJECTS`, including `CHAPORA_RIVER`).
2. On first load, Zustand initializes from seed and persists to `localStorage` key `luxecircle-storage`.
3. Admin create/update/delete mutates the in-browser store.
4. Public pages that call `useProjects()` / `useProjectBySlug()` show **hydrated store data after load**; before hydration they fall back to seed `PROJECTS`.
5. **Edits do not sync to the server, Git, or other browsers.** Clearing site data / another device resets to seed (plus merge rules below).

### Seed merge / migrate behaviour

`mergeSeedProjects` (store migrate):

- Ensures every seed project ID still exists
- Prefers persisted copies when present
- Backfills missing nested fields (`products`, `amenities`, `keyHighlights`, `aiAnalysis`) from seed
- Keeps admin-created custom projects that are not in seed

Bump `version` in the persist config when you need forced migrations.

---

## 7. Admin CMS

### URLs

| Path | Purpose |
|------|---------|
| `/admin/login` | Login |
| `/admin` | Dashboard |
| `/admin/projects` | Project list |
| `/admin/projects/new` | Create |
| `/admin/projects/edit/[id]` | Edit |
| `/admin/properties` → `/admin/projects` | Redirect (legacy) |

### Demo credentials (client-side only)

```
Email:    admin@luxecircle.com
Password: admin123
```

Defined in `lib/store.ts`. **Not secure for production.** Anyone can read the bundle / this doc. Replace with a real auth provider (Auth.js, Clerk, Cognito, etc.) and a real database before treating admin as private.

### Auth behaviour

- `login` / `logout` in Zustand
- `isAuthenticated` + `user` persisted in `localStorage`
- `AdminAuthWrapper` waits for hydration, then redirects unauthenticated users to `/admin/login`

### CRUD surface

Admin form fields cover country, pricing, AI scores, highlights, location intelligence, risk flags, etc. (`lib/project-form.ts`). Products/amenities for complex projects may still lean on seed structure for Chapora product sub-routes.

`resetProjects()` restores seed projects in the current browser.

### Public live wiring

Listings, featured cards, country filters, and `/projects/[slug]` read from the store after hydration so **local** admin edits appear on the public site **in that same browser**.

---

## 8. Routes map (public)

| Route | Role |
|-------|------|
| `/` | Home + country selector |
| `/india` | India / Goa market page |
| `/sri-lanka` | Sri Lanka retirement + investment page |
| `/listings` | Filterable listings (country, search, type, location) |
| `/projects/chapora-river` | Featured Chapora project |
| `/projects/chapora-river/[product]` | Studio / 1BHK product pages |
| `/projects/[slug]` | Dynamic project page from store/seed |
| `/properties` | Property listing UI (detail-tab style) |
| `/properties/[id]` | Property detail (Details / Location / Analytics / Features tabs) |
| `/investment-thesis` | Thesis content |
| `/how-ai-vetting-works` | AI vetting steps |
| `/locations` | Locations |
| `/services` | Services |
| `/contact` | Contact form UI |

### Config redirects (`next.config.mjs`)

| From | To | Permanent |
|------|----|-----------|
| `/admin/properties` | `/admin/projects` | no |
| `/admin/properties/:path*` | `/admin/projects` | no |
| `/projects/sagrados` | `/projects/chapora-river` | yes |
| `/projects/sagrados/:path*` | `/projects/chapora-river/:path*` | yes |

---

## 9. Data model (summary)

### `InvestmentProject` (`lib/luxecircle-data.ts`)

Core fields include: `id`, `slug`, `name`, `formerName?`, `country` (`india` \| `sri-lanka`), `region`, `market`, positioning copy, pricing (`startingPrice`, `pricePerSqFt`, `marketPricePerSqFt`), `completionTimeline`, yield / amenity / AI vetting fields, `keyHighlights`, `amenities`, `products[]`, `aiAnalysis`, `locationIntelligence`, etc.

### Countries (`lib/countries-data.ts`)

`COUNTRIES` drives `/india` and `/sri-lanka` hero copy, markets, and segments (investment vs retirement/growth).

### Listings (`lib/listings.ts`)

Maps projects/products → `ListingCardItem` for cards and filters (`allListingItems`, `filterListings`).

### Property detail seed (`lib/property-data.ts`)

Supports `/properties` and tabbed detail views (separate from investment project model where needed for that UI).

---

## 10. Brand & content conventions

- Brand name should read as a primary signal on marketing surfaces (LuxeCircle).
- India scope is intentionally **Goa-only** for now; expand markets in `countries-data` + project `country`/`region` fields.
- Sri Lanka messaging splits **retirement** and **investment** segments.
- AI vetting copy is product narrative (steps in `AI_VETTING_STEPS`); there is no separate ML service in this repo.

---

## 11. Operational checklist

### Ship a content/code change

```bash
# local
npm run dev:clean   # if .next is weird
# verify UI

git add -A
git commit -m "…"
git push origin main

# until GitHub↔Vercel is connected:
vercel --prod
```

### Confirm domain health

1. Confirm A/CNAME still match §4
2. Open https://luxecircle.in and https://www.luxecircle.in
3. Check certificate padlock / `server: Vercel` on response headers

### Connect GitHub auto-deploy (recommended follow-up)

1. In Vercel account settings, add GitHub Login Connection for access to `scrol`
2. Project → Settings → Git → connect `scrol/luxecircle`
3. Production branch: `main`
4. Confirm subsequent pushes deploy automatically

### Harden before real customers

- [ ] Replace client-only admin auth
- [ ] Persist projects in a database / CMS (not `localStorage`)
- [ ] Rotate demo WhatsApp / email placeholders
- [ ] Change or remove demo admin password from client bundle
- [ ] Add analytics / consent if required
- [ ] Confirm image CDN allowlist beyond Unsplash
- [ ] Wire contact form to email/CRM (currently UI-level)

---

## 12. Known limitations & nuances

1. **Admin data is per-browser.** Production visitors do not see your local admin edits.
2. **Auth is demo-grade.** Credentials are hardcoded client-side.
3. **Dual account split.** GitHub `scrol` vs Vercel `aravind-vumoniccoms-projects` requires intentional access management.
4. **No Git integration on Vercel yet.** Manual / CLI deploys until Login Connection is fixed.
5. **Custom domain is live** on Vercel via GoDaddy DNS; local caches may lag after future DNS edits.
6. **GoDaddy forwarding locks apex A records** until forwarding / connected products are removed (see §4).
7. **`.next` corruption.** Never build over a running dev server; use `dev:clean` to recover.
8. **Chapora product deep links** are still specialized under `/projects/chapora-river/[product]`; generic `/projects/[slug]` covers project-level pages for store-driven projects.
9. **`.vercel/` is gitignored.** Linking is local to each machine; teammates re-run `vercel link`.

---

## 13. File map (orientation)

```
app/
  page.tsx                 Home
  india/ sri-lanka/        Country markets
  listings/                Listings + filters
  projects/                Chapora + dynamic [slug]
  properties/              Tabbed property UI
  admin/                   Login + dashboard + project CRUD
  contact/ services/ …     Marketing pages
components/
  luxecircle/              Public listing/marketing widgets
  admin/                   Project form
  property/                Detail tabs view
  ui/                      Primitives (button, card, tabs, …)
lib/
  luxecircle-data.ts       Brand + seed projects + AI thesis copy
  countries-data.ts        India / Sri Lanka configs
  listings.ts              Listing adapters & filters
  store.ts                 Auth + projects persist
  project-form.ts          Admin form mapping
  property-data.ts         Properties section seed
next.config.mjs            Images allowlist + redirects
DOCUMENTATION.md           This file
```

---

## 14. Quick reference URLs

| Resource | URL |
|----------|-----|
| GitHub | https://github.com/scrol/luxecircle |
| Vercel production | https://luxecircle.vercel.app |
| Custom domain | https://luxecircle.in |
| www | https://www.luxecircle.in |
| Admin login (local/prod) | `/admin/login` |
| Chapora project | `/projects/chapora-river` |
| Milestone tag | `milestone/luxecircle-v1` |

---

*Last updated: August 2026 — GitHub under `scrol`, Vercel production, and `luxecircle.in` / `www` DNS live on Vercel via GoDaddy.*
