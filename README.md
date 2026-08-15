# LuxeCircle

AI-vetted real estate across **India (Goa)** and **Sri Lanka**. Production Next.js app with server auth, Prisma CMS, lead capture, and a restrained luxury UI.

| | |
|--|--|
| **Live** | https://luxecircle.in |
| **Vercel** | https://luxecircle.vercel.app |
| **Repo** | https://github.com/scrol/luxecircle |

## Quick start

```bash
cp .env.example .env   # set AUTH_SECRET + ADMIN_PASSWORD
npm install
npm run db:setup
npm run dev
```

- Site: http://localhost:3000  
- Admin: http://localhost:3000/admin/login (credentials from `.env`)

## Production posture

- **Auth:** httpOnly JWT session (`lc_session`), middleware-protected `/admin`
- **CMS:** Prisma (SQLite locally; use Postgres `DATABASE_URL` in production)
- **Leads:** `POST /api/contact` persists to DB; optional SMTP notify; WhatsApp handoff
- **SEO:** metadata, `sitemap.xml`, `robots.txt`, privacy & terms
- **UI:** brand-led hero, Fraunces + Manrope, full-bleed markets, motion on hero

Full reference: **[DOCUMENTATION.md](./DOCUMENTATION.md)** · Restore points: **[VERSIONS.md](./VERSIONS.md)**
