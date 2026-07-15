# CLAUDE.md — Simply Devine Enterprises

> Supersedes the earlier draft. Palette, form fields, and image manifest are now locked
> against the approved mockup. `simply-devine-mockup.html` is the visual source of truth —
> read it before writing any component.

---

## Project Overview

Lead generation service website. Businesses submit a request for leads; the owner
contacts them within 2 hours and delivers leads within 48 hours.

**Business name:** Simply Devine Enterprises
**Tagline:** We Are Your Marketing Source
**Promise:** Get leads for your business within 48 hours
**Form promise:** Someone will contact you within 2 hours to discuss your lead request

The lead capture form IS the business. It must never silently fail. Every submission
must be written to Postgres AND trigger an email, and the two must be independent —
if the email provider is down, the lead is still saved.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.2 (App Router, TypeScript, React 19) |
| Hosting | Railway (auto-deploy from GitHub `main`) |
| Database | Railway Postgres |
| DB client | `pg` (node-postgres) |
| Email | Brevo (transactional REST API — no SDK) |
| Styling | Plain CSS + CSS custom properties (no Tailwind) |
| Fonts | `next/font/google` — Oswald + Inter (self-hosted at build time) |
| Auth | Single password on `/admin` via signed httpOnly cookie (`jose`) |

**Deploy flow:** push to `main` → Railway auto-deploys. No PRs.

**Deliberately NOT used:** Prisma, Tailwind, Clerk, NextAuth, any UI component library,
any icon library. All icons are hand-written inline SVG — they already exist in the
mockup, copy them out.

> **Stack note:** this file originally specified Next.js 14. At build time (2026-07-15)
> the latest stable Next.js release was 16.2.10 (React 19), so the project was scaffolded
> on that version instead — App Router, TypeScript, and every convention below still apply.

---

## Design Tokens — LOCKED

Live in `app/globals.css` under `:root`. **Never hardcode a hex value anywhere else.**
Every component references `var(--...)`.

```css
:root{
  --navy:        #16294D;  /* headers, buttons, trust bar, all headings */
  --navy-deep:   #0E1D38;  /* hover state on navy */
  --gold:        #BE8B26;  /* CTA buttons, accents, rules */
  --gold-bright: #C89A31;  /* gold hover, trust bar icons */
  --ink:         #1A2233;  /* body text */
  --muted:       #5B6577;  /* secondary text, placeholders */
  --bg:          #FFFFFF;
  --surface:     #EDF1F7;  /* the form section background */
  --border:      #DCE2EA;

  --font-display: var(--font-oswald);  /* wired via next/font */
  --font-sans:    var(--font-inter);
  --radius: 6px;
  --maxw: 1180px;
}
```

**Typography:** Oswald 600/700 for all display headings (uppercase, condensed).
Inter 400/500/600/700 for everything else. Hero H1 is Oswald 700 at 62px desktop /
38px mobile, with "GET LEADS" at 70px and "WITHIN 48 HOURS" in `--gold` at 56px.

---

## Site Structure

Single marketing page (`/`) plus a protected admin area. Section order:

1. **Header** (sticky, white) — logo + wordmark + tagline left, nav center
   (Home, About Us, Services, Industries We Serve, Testimonials), navy "GET LEADS"
   button right anchoring to `#request`. Nav collapses to a hamburger under 1080px.
2. **Hero** — gold eyebrow, three-line H1, supporting copy, gold "GET STARTED TODAY"
   CTA. Photo bleeds off the right edge, faded into white with a
   `linear-gradient` overlay. Stacks to photo-on-top under 880px.
3. **Industries We Assist** — centered heading with gold rules either side; 7 cards
   in a row, each: photo → navy circular badge (white inline-SVG icon) overlapping
   the photo's bottom edge → uppercase navy label. Thin vertical dividers between
   cards. Grid drops 7 → 4 → 2 columns.
4. **Let Us Help You Grow** (`--surface` bg, `id="request"`) — left column: gold
   outlined circle icon, heading, gold rule, copy, and a white "2 HOURS" promise card.
   Right column: the white Request Leads form card.
5. **Trust bar** (navy) — 3 columns (Quality Leads / Fast Delivery / Focus on Growth)
   with gold icons, plus a headset photo bleeding off the right under a navy gradient.
   Photo hides under 880px.
6. **Footer** (white) — logo block, description paragraph, gold phone icon with
   phone number and email.

### `/admin` — password gate → lead dashboard

Table of all leads, newest first. Columns: date, business, industry, quantity,
phone, email, status. Status editable inline (dropdown). Click a row to expand full
detail including address. Reuse the same tokens — navy header row, gold accents.

---

## Assets

### Owner-supplied

| File | Notes |
|---|---|
| `/public/hero.jpg` | Shayne's branded office photo (SD logo on the wall). **In place** — real photo, not the Pexels stand-in. |
| `/public/logo.png` | Real SD monogram, transparent PNG. **Still a placeholder** — the header/footer `.brand-mark` currently render the inline SVG monogram from the mockup. Swap in the real transparent PNG before launch. |

### Stock photos — Pexels, free for commercial use, no attribution required

Downloaded into `/public/industries/` via `scripts/fetch-images.mjs`. Not hotlinked
from the Pexels CDN in production.

| Slot | Local path | Pexels photo ID |
|---|---|---|
| Home Healthcare | `home-healthcare.jpg` | 18271866 |
| Business Funding | `business-funding.jpg` | 33175648 |
| Landscaping | `landscaping.jpg` | 11364122 |
| Income Tax Clients | `income-tax.jpg` | 6863279 |
| Car Sales | `car-sales.jpg` | 97079 |
| Health Insurance | `health-insurance.jpg` | 6578806 |
| Life Insurance | `life-insurance.jpg` | 30675902 |
| Trust bar headset | `headset-agent.jpg` | 8867176 |

URL pattern:
`https://images.pexels.com/photos/{ID}/pexels-photo-{ID}.jpeg?auto=compress&cs=tinysrgb&w=800`

`next/image` renders the hero and trust-bar photos with `fill` inside their
absolutely-positioned containers (matching the mockup's `object-fit: cover` bleed),
and the industry cards the same way inside their fixed-height photo tiles.

---

## Lead Form

### Fields (in order)

| Field | Name | Type | Required | Validation |
|---|---|---|---|---|
| Business Name | `business_name` | text | yes | 2–120 chars |
| Address | `address` | text | yes | 5–250 chars |
| Contact Phone Number | `phone` | tel | yes | 10–15 digits after stripping non-digits |
| Email Address | `email` | email | yes | standard email regex |
| Your Industry | `industry` | select | yes | must match allowed list |
| Number of Leads You Would Like to Purchase | `lead_quantity` | select | yes | must match allowed list |
| — (honeypot) | `website` | text | no | must be EMPTY — if filled, return success and discard |

**Industry options** (exact strings, stored verbatim):
`Home Healthcare`, `Business Funding`, `Landscaping`, `Income Tax Clients`,
`Car Sales`, `Health Insurance`, `Life Insurance`, `Other`

**Lead quantity options** (exact strings, stored verbatim):
`25 leads`, `50 leads`, `100 leads`, `250 leads`, `500 leads`, `1,000+ leads`,
`Not sure — help me decide`

> `lead_quantity` is a **string**, not an integer — "1,000+ leads" and
> "Not sure — help me decide" are not numbers. Store as TEXT. The "not sure" option
> exists so nobody bounces because they can't answer; treat those as hot leads.

### Behavior

- Validate on the client (inline errors, red border on the offending control) AND
  re-validate on the server (`lib/validation.ts`, shared by both). Never trust the client.
- Submit button shows a loading state and is disabled during submit. Prevent double-submit.
- On success: replace the form card's contents with the success panel — gold check
  circle, "Request Received", and *"Someone will contact you within 2 hours to discuss
  your lead request."*
- On failure: keep the entered values, show an error with the phone number as fallback.
- Honeypot `website` is visually hidden (`position:absolute; left:-9999px`),
  `tabindex="-1"`, `autocomplete="off"`.
- Selects render placeholder text in `--muted` and switch to `--ink` once a real
  option is chosen.

---

## Database

```sql
CREATE TABLE IF NOT EXISTS leads (
  id            SERIAL PRIMARY KEY,
  business_name TEXT        NOT NULL,
  address       TEXT        NOT NULL,
  phone         TEXT        NOT NULL,
  email         TEXT        NOT NULL,
  industry      TEXT        NOT NULL,
  lead_quantity TEXT        NOT NULL,
  status        TEXT        NOT NULL DEFAULT 'new',
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_status_idx     ON leads (status);
```

**`status` values:** `new` | `contacted` | `won` | `lost`

**Migration approach:** a single `db/schema.sql`, run by `npm run db:setup`
(a small Node script). No migration framework.

**Connection:** one shared `pg` Pool in `lib/db.ts`, lazily instantiated behind a
`Proxy` so importing the module never throws during Next.js's build-time page-data
collection when `DATABASE_URL` isn't set yet. Set `ssl` conditionally — Railway's
internal networking doesn't need it, external connections do.

---

## Email (Brevo)

Two emails fire on every valid submission, via `fetch` to
`https://api.brevo.com/v3/smtp/email` (header: `api-key`). No SDK.

1. **Owner alert** → `NOTIFY_EMAIL`
   Subject: `New Lead Request — {business_name} ({lead_quantity})`
   Body: every field, plus a link to `/admin`. `replyTo` set to the submitter's email.
2. **Client auto-reply** → submitter's email
   Subject: `We received your lead request — Simply Devine Enterprises`
   Body: confirms the 2-hour callback and 48-hour delivery promise.

**Critical order:** insert to Postgres → send emails → return success. Wrap both sends
in try/catch. Email failure is logged but must NOT fail the request. Postgres is the
source of truth.

---

## Environment Variables (Railway)

```
DATABASE_URL=          # Railway Postgres service reference
BREVO_API_KEY=
BREVO_SENDER_EMAIL=    # verified sender in Brevo
BREVO_SENDER_NAME=Simply Devine Enterprises
NOTIFY_EMAIL=          # where lead alerts go
ADMIN_PASSWORD=        # compared with crypto.timingSafeEqual
SESSION_SECRET=        # 32+ random chars, signs the admin cookie
NEXT_PUBLIC_SITE_URL=  # https://... used in email links
```

See `.env.example`.

---

## Admin Auth

- `/admin` → no valid session cookie renders a password form (`AdminLogin.tsx`).
- `POST /api/admin/login` → compare against `ADMIN_PASSWORD` with
  `crypto.timingSafeEqual`. On success sign a JWT with `jose`, set an httpOnly,
  secure, sameSite=lax cookie, 7-day expiry. `DELETE /api/admin/login` logs out.
- `/admin` and `/api/admin/*` are guarded server-side via `lib/auth.ts#isAdminSessionValid`.
- Rate limit login attempts in memory (5 per 15 min per IP) — sufficient at this scale.

---

## Contact Details

- Phone: `(803) 719-3198` — confirmed real
- Email: `support@simplydevineenterprises.com`

**Confirm the email is the real value before launch** — it was a placeholder in the
original mockup.

---

## Milestones

| # | Milestone | Status |
|---|---|---|
| 1 | Repo scaffold + Railway deploy | Scaffolded locally; connect Railway project and push to deploy |
| 2 | Landing page — all six sections, ported from the mockup | Done — matches the mockup pixel-for-pixel, form is fully wired to the API |
| 3 | Postgres schema + `POST /api/leads` + form wiring | Done — code complete, needs a live `DATABASE_URL` to verify writes |
| 4 | Brevo owner alert + client auto-reply | Done — code complete, needs `BREVO_API_KEY`/sender/notify env vars to verify |
| 5 | `/admin` login + lead dashboard + status editing | Done |
| 6 | Localize images, drop in real hero + logo, SEO metadata, favicon, OG image, custom domain | Hero photo in place; still need real `logo.png`, favicon, and custom domain |

---

## Conventions

- TypeScript everywhere. No `any` in route handlers.
- Server Components by default; `"use client"` only for interactive pieces
  (`LeadForm`, `Header`'s mobile nav, `AdminLogin`, `LogoutButton`, `LeadTable`).
- Shared types in `lib/types.ts`.
- Validation logic in `lib/validation.ts`, imported by BOTH the client form and the
  API route — one source of truth.
- Phone numbers stored as submitted; formatted for display only (`LeadTable.tsx`).
- Port the mockup's CSS as-is into `globals.css` plus per-component styles. It is
  already responsive at 1080 / 880 / 620px — don't re-derive the breakpoints.

---

## File Tree

```
/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── admin/
│   │   ├── page.tsx
│   │   ├── AdminLogin.tsx
│   │   ├── LogoutButton.tsx
│   │   └── LeadTable.tsx
│   └── api/
│       ├── leads/route.ts
│       └── admin/
│           ├── login/route.ts
│           └── leads/
│               ├── route.ts
│               └── [id]/route.ts
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Industries.tsx
│   ├── LeadForm.tsx
│   ├── TrustBar.tsx
│   └── Footer.tsx
├── lib/
│   ├── db.ts
│   ├── email.ts
│   ├── auth.ts
│   ├── validation.ts
│   └── types.ts
├── db/
│   └── schema.sql
├── scripts/
│   ├── db-setup.mjs
│   └── fetch-images.mjs
├── public/
│   ├── hero.jpg
│   └── industries/
├── CLAUDE.md
├── package.json
├── tsconfig.json
└── next.config.ts
```
