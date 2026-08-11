# Reviewly

Add your website, get a review link. Anyone who opens the link sees your live
site full-screen in an iframe, with a floating notch to leave a name, star
rating, and written review — no account required on the reviewer's end.

## Stack

- Next.js (App Router, TypeScript, Tailwind v4) — deploys on Vercel
- Neon Postgres via Drizzle ORM (`websites`, `reviews` tables)
- Neon Auth (Managed Better Auth, `@neondatabase/auth`) — accounts for site
  owners only; reviewers just type a name

## Local setup

1. Create a Neon project and copy its pooled connection string into
   `DATABASE_URL`.
2. In the Neon console, enable **Neon Auth** for the project and copy the
   auth base URL into `NEON_AUTH_BASE_URL` (looks like
   `https://ep-xxx.neonauth.<region>.aws.neon.tech/<db>/auth`).
3. Generate a cookie secret: `openssl rand -base64 32` → `NEON_AUTH_COOKIE_SECRET`.
4. Copy `.env.example` to `.env.local` and fill in the three values above.
5. Install deps and run migrations:

   ```bash
   npm install
   npx drizzle-kit generate   # only needed after changing db/schema.ts
   npx drizzle-kit migrate
   ```

6. `npm run dev` and open `http://localhost:3000`.

## Deploying to Vercel

1. Push this repo to GitHub and import it in Vercel.
2. Add the same three env vars (`DATABASE_URL`, `NEON_AUTH_BASE_URL`,
   `NEON_AUTH_COOKIE_SECRET`) in the Vercel project settings.
3. Deploy. Migrations aren't run automatically — run
   `npx drizzle-kit migrate` locally (or in a CI step) against the
   production `DATABASE_URL` after schema changes.

## How it works

- `app/page.tsx` — marketing homepage
- `app/auth/sign-in`, `app/auth/sign-up` — site-owner accounts (Neon Auth)
- `app/dashboard` — add a website, see all your sites and their average rating
- `app/dashboard/[id]` — full review list for one site
- `app/r/[slug]` — the public review page: full-screen iframe of the site
  plus a floating notch that opens a review form (name, 1–5 stars, text)
- `proxy.ts` — Next.js proxy (formerly "middleware") that gates `/dashboard/*`
  behind a signed-in session

## Known limitation

Some sites set `X-Frame-Options` / `Content-Security-Policy: frame-ancestors`
headers that block iframe embedding entirely (banks, Google, many modern
SPAs). Because the iframe is cross-origin, the browser gives no JS signal
when this happens — the page just renders blank. The review notch always
includes an "Open it directly ↗" link as a fallback so reviewers can still
browse the real site in a new tab and leave a review. Test with
`https://example.com` (embeddable) to see the intended experience.
