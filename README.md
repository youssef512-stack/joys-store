# JOY'S — Story Mode · site e-commerce

Next.js 16 (App Router, Cache Components) · React 19 · Tailwind v4 · Prisma 7 + PostgreSQL · paiement à la livraison uniquement.

Full guide (French): `../../OUTPUT/JOYS-systeme-de-commande-guide.md`.

## Local development

```bash
npm install
npm run db:dev              # local Postgres (prints the DATABASE_URL to put in .env.local)
npx prisma migrate deploy   # create tables
npm run db:seed             # catalogue + first OWNER admin from ADMIN_* env vars
npm run dev                 # http://localhost:3000 · staff area: /admin
```

Copy `.env.example` to `.env.local` and fill it; every variable is documented there.

## Structure

| Path | Role |
|---|---|
| `app/(site)/` | Storefront (unchanged design) incl. `/commande`, `/commande/confirmation`, `/suivi` |
| `app/admin/` | Staff area: `connexion`, `(panel)/` dashboard, `commandes`, `notifications`, `parametres`; `actions.ts` server actions |
| `app/api/orders/*` | Order creation, server-side quote, confirmation read (signed token), public tracking |
| `app/api/cron/notifications` | Retries failed staff emails (Bearer `CRON_SECRET`) |
| `lib/server/` | DB client, order logic (transactions, stock), auth, email, rate limiting, settings |
| `prisma/` | Schema, migrations, seed |
| `proxy.ts` | Redirects unauthenticated `/admin/*` to login, adds `noindex` / `no-store` |

## Rules kept by the code

- Prices, stock and totals are always recomputed on the server; amounts are stored as integer millimes.
- No online payment of any kind; payment method is always cash on delivery.
- Delivery fee is `null` (to be confirmed by staff) until an admin sets it.
- Confirmation is shown only after the order is committed; an idempotency key prevents duplicates.
- Local PGlite (`prisma dev`) allows a single connection: inside `db.$transaction` use only `tx`.

## Scripts

`npm run build` (runs `prisma generate`), `npm run db:migrate` (new migration in dev), `npm run db:deploy` (apply migrations in prod), `npm run db:studio`, `node scripts/sql.mjs "<SQL>"` (dev helper).
