# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

Reviewly: site owners sign up, add a website URL, and get back a `/r/[slug]` link. Opening that link full-screens the target site in an iframe with a floating notch that lets a visitor (no account needed) leave a name + 1–5 star rating + written review.

## Commands

```bash
npm run dev      # start dev server (Turbopack)
npm run build    # production build — also runs the TypeScript check
npm run lint     # eslint (flat config: eslint-config-next core-web-vitals + typescript)
```

No test suite is configured.

### Database (Drizzle + Neon)

```bash
npx drizzle-kit generate   # after editing db/schema.ts — writes a new drizzle/NNNN_*.sql migration
npx drizzle-kit migrate    # applies pending migrations to DATABASE_URL
```

`drizzle-kit` reads `DATABASE_URL` from the environment directly (not via Next.js' `.env.local` loader), so export it manually first if running these outside `next dev`/`next build`. Note `DATABASE_URL` contains an unescaped `&` (`...sslmode=require&channel_binding=require`) — always single-quote it in shell commands, or `source`-ing `.env.local` will silently truncate the value at the `&`.

## Architecture

**Stack:** Next.js 16 (App Router, Turbopack, TypeScript), Tailwind v4, Neon Postgres via `drizzle-orm`/`@neondatabase/serverless`, Neon Auth (`@neondatabase/auth` — Neon's Managed Better Auth service, not the legacy `@stackframe/stack` package) for site-owner accounts only.

**Next.js 16 breaking change:** the middleware file is `proxy.ts` at the project root (not `middleware.ts`) — see `AGENTS.md` / `node_modules/next/dist/docs/` before assuming a training-data convention still holds.

### Auth model — two different notions of "user"

- **Site owners** have real accounts via Neon Auth. `lib/auth/server.ts` exports `auth` (`createNeonAuth`), used in server components/actions to call `auth.getSession()`, `auth.signUp.email()`, `auth.signIn.email()`. `lib/auth/client.ts` exports `authClient` for client components. The `app/api/auth/[...path]/route.ts` catch-all proxies all Better Auth endpoints (`sign-up/email`, `sign-in/email`, `get-session`, etc. — see `auth.handler()`). `proxy.ts` gates `/dashboard/:path*` behind a session, redirecting to `/auth/sign-in`.
- **Reviewers** have no account. `app/r/[slug]/actions.ts`'s `submitReview` just records a free-text `reviewerName` alongside the rating/body — this is intentional, not a missing feature.

### Data model (`db/schema.ts`)

Two tables, no DB-level FK between them and Neon Auth's own user store (it's an external/managed service — `websites.ownerId` is a plain `text` column holding the Neon Auth user id):

- `websites`: `id`, `ownerId`, `name`, `url`, `slug` (unique, random via `nanoid` — this is the `/r/[slug]` public key), `createdAt`
- `reviews`: `id`, `websiteId` (FK → `websites.id` cascade), `reviewerName`, `rating` (smallint, checked 1–5), `body`, `createdAt`

### Route structure (`app/`)

- `app/page.tsx` — marketing homepage
- `app/auth/sign-in`, `app/auth/sign-up` — client-component forms using `useActionState` against server actions in `app/auth/actions.ts`
- `app/dashboard/page.tsx` — protected (by `proxy.ts`), lists the signed-in owner's sites with a Drizzle `leftJoin` + `groupBy` for avg rating/review count; `app/dashboard/actions.ts` has `addWebsite` (validates + normalizes the URL, generates the slug) and `signOutAction`
- `app/dashboard/[id]/page.tsx` — single site's full review list; scopes the query by both `id` and `ownerId` so one owner can't view another's reviews via a guessed URL
- `app/r/[slug]/page.tsx` — the public review page: public (no auth), fetches the site by slug, renders a full-viewport sandboxed `<iframe src={site.url}>` plus `ReviewNotch.tsx` (floating pill that toggles a review form panel). `app/r/[slug]/actions.ts`'s `submitReview` is a slug-bound server action (`submitReview.bind(null, slug)`) called from the client form.

**Known, intentional limitation:** some target sites send `X-Frame-Options`/CSP `frame-ancestors` headers that block iframe embedding, and because the iframe is cross-origin there's no JS signal when this happens (blank iframe, no error event). `ReviewNotch` always shows an "Open it directly ↗" fallback link for this reason — don't try to "fix" the blank iframe with JS detection, it isn't feasible for cross-origin frames. `https://example.com` is a known-embeddable site for manual testing.

### Design system

`design.md` at the repo root is the canonical style reference (colors, type scale, spacing, component specs) — consult it before styling anything new. Its tokens are transcribed into `app/globals.css`'s Tailwind `@theme` block (`--color-parchment`, `--color-signal-blue`, `--font-ppmondwest`, etc.). The spec's custom fonts (ppmondwest, af) aren't available, so `app/layout.tsx` substitutes Fraunces/Inter via `next/font/google`, mapped to the same `--font-ppmondwest`/`--font-af` CSS variables — component code should keep referencing those variable names rather than the font substitutes directly. Shared building blocks live in `components/ui/` (`Button` with `primary`/`secondary`/`filled`/`ghost` variants, `Card`, `Input`/`Textarea`, `NavPill`, `StarRating` in both readonly-display and interactive-picker modes) — reuse these instead of one-off styling.

## Environment variables

`DATABASE_URL`, `NEON_AUTH_BASE_URL`, `NEON_AUTH_COOKIE_SECRET` — see `.env.example` and `README.md` for how to obtain each from the Neon console. `NEON_AUTH_COOKIE_SECRET` must be ≥32 characters (`openssl rand -base64 32`).
