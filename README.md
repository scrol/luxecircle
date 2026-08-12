# LuxeCircle

AI-vetted real estate platform for **India (Goa)** and **Sri Lanka** — investment, retirement, and growth-oriented listings with an admin project CMS.

| | |
|--|--|
| **Live** | https://luxecircle.in · https://www.luxecircle.in |
| **Vercel alias** | https://luxecircle.vercel.app |
| **Repo** | https://github.com/scrol/luxecircle |

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000. If the UI looks broken after a build, run `npm run dev:clean`.

**Admin (demo):** http://localhost:3000/admin/login — `admin@luxecircle.com` / `admin123`

## Hosting

- **Vercel** project `luxecircle` (team `aravind-vumoniccoms-projects`)
- **DNS (GoDaddy):** `@` → A `76.76.21.21`; `www` → CNAME `cname.vercel-dns.com`
- Deploy: `vercel --prod` (GitHub auto-deploy not connected yet — see docs)

## Documentation

Full reference — product, architecture, admin nuances, Vercel, GoDaddy DNS (including locked A-record workaround), and ops checklists:

**→ [DOCUMENTATION.md](./DOCUMENTATION.md)**

## Stack

Next.js 14 · TypeScript · Tailwind · Zustand · Radix UI
