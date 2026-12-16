# Frontier MFG — frontiermfg.ca

Marketing/site for Frontier Manufacturing Services. Static [Astro](https://astro.build) build, hosted on **Cloudflare Workers**, with a contact form backed by a Worker function that emails leads (Resend) and logs them to Notion.

---

## Architecture

```
Visitor
  │
  ▼
Cloudflare Worker (frontiermfgwebsite)
  ├── request matches a static file ──► served from ./dist (no Worker code runs)
  └── POST /api/contact ─────────────► worker/index.js handler
                                          ├── validate + honeypot check
                                          ├── write row to Notion (Leads DB)
                                          └── email info@frontiermfg.ca (Resend)
```

- **Static site:** Astro builds to `./dist`. The Worker serves those files via the `ASSETS` binding. A request matching a static file is served directly — the Worker function only runs for unmatched paths (`/api/contact`, plus 301 redirects from the retired `/lightwell` and `/baseline` URLs to `/how-it-works#measure`).
- **Contact form:** `src/components/ContactForm.astro`, used on `/contact`, posts JSON to `/api/contact`. The Worker validates, logs to Notion, and emails the lead. Notion failures are non-fatal (logged, email still sends) so a lead is never lost; a Resend failure returns an error to the visitor.
- **No Astro adapter:** the site is a pure static build. The only dynamic code is the standalone Worker route.

## Tech stack

- Astro (static output), Tailwind CSS v4 (design tokens — see Theming below)
- Fonts: Inter (all text) and Archivo (the wordmark; variable weight and width axes), self-hosted from `@fontsource` packages via Astro's font API
- Icons: Lucide (`@lucide/astro`)
- Cloudflare Workers + Static Assets (`wrangler`)
- Resend (transactional email)
- Notion API (lead logging)

---

## Project structure

```text
/
├── public/                      # static assets, copied to dist as-is
│   ├── favicon.ico / favicon.svg
│   ├── og-image.png             # social share card (see SEO below)
│   └── robots.txt
├── scripts/
│   └── og-image.py              # regenerates public/og-image.png (one-off tool)
├── src/
│   ├── content/
│   │   ├── blog/                # blog posts (.md / .mdx)
│   │   └── case-studies/        # case studies; _template.md shows the format
│   ├── assets/
│   │   └── mike-wait.jpg        # headshot (Home and About), resized to WebP at build
│   ├── content.config.ts        # collection schemas
│   ├── data/
│   │   ├── site.ts              # business NAP, service area, services, form options
│   │   ├── schema.ts            # JSON-LD structured-data builders
│   │   └── content.ts           # collection queries (draft handling)
│   ├── layouts/
│   │   └── Base.astro           # <html> shell, <head>, SEO meta, JSON-LD
│   ├── styles/
│   │   └── global.css           # design tokens, band colours, shared classes
│   ├── components/
│   │   ├── Header.astro         # sticky nav + mobile menu
│   │   ├── Footer.astro         # footer nav + NAP block
│   │   ├── ContactForm.astro    # the lead form (posts to /api/contact)
│   │   ├── ContactCta.astro     # closing "Start a project" band
│   │   ├── PageHero.astro       # inner-page hero on the drafting grid
│   │   ├── SectionHead.astro    # eyebrow label + H2 + lead (+ optional link)
│   │   ├── ClampDrawing.astro   # home hero: pneumatic clamp fixture shop drawing (SVG)
│   │   ├── ExampleChart.astro   # "Example data" chart on How we work
│   │   ├── LeaderCallout.astro  # leader-line annotation for the chart (SVG)
│   │   └── ServiceIcon.astro    # line icon per service id
│   └── pages/
│       ├── index.astro          # home
│       ├── how-it-works.astro   # How we work: Look / Scope / Design / Build & support
│       ├── services.astro       # the six services + Productivity Assessment
│       ├── blog/                # blog index (drawing register) + post template
│       ├── payback-calculator.astro  # client-side only; nothing stored or sent
│       ├── case-studies/        # index + template (hidden while empty)
│       ├── about.astro
│       ├── contact.astro        # Start a project (lead form) + service area
│       └── sitemap.xml.ts       # generates /sitemap.xml at build time
├── worker/
│   └── index.js                 # Worker: serves assets, /api/contact, old-URL redirects
├── wrangler.jsonc               # Worker config (name, main, assets dir/binding)
├── astro.config.mjs             # Astro config (site URL, MDX, fonts, Tailwind via Vite)
├── .nvmrc                       # pins Node 22 for the build
└── package.json
```

Each page composes `Header` and `Footer` inside `layouts/Base.astro`.

### Blog posts and case studies

Both are content collections (`src/content.config.ts`). Frontmatter:

| Field | Blog | Case studies |
|---|---|---|
| `title`, `description` | required | required |
| `topic` | `lean`, `scrap`, `setup`, `machines`, `fluid-power` or `automation` (labels in `src/data/content.ts`) | — |
| `industry` | — | optional |
| `pubDate` | required | required |
| `draft` | default `false` | default `false` |

- **Drafts** (`draft: true`) render under `npm run dev` only, marked DRAFT and
  noindex. Every `npm run build`, including Cloudflare branch previews, leaves
  them out of the pages, the sitemap, and the nav. To publish, set
  `draft: false` and update `pubDate`.
- **Case studies** stay out of the nav and the sitemap, and `/case-studies` is
  noindex, until the first one is published. Copy
  `src/content/case-studies/_template.md` to start one; files beginning with `_`
  are ignored.
- The blog was called Learn until December 2026. The Worker redirects
  `/learn` and `/learn/*` to `/blog` with the same slug.
- There is no RSS feed.

> Note: this project does **not** use a Cloudflare Pages `functions/` directory. Server logic lives in `worker/index.js` (Workers, not Pages).

---

## How the contact form works

1. **Frontend** (`src/components/ContactForm.astro`): on submit, prevents the default, gathers fields, and `fetch`-POSTs JSON to `/api/contact`. Shows an inline status message based on the JSON response (`{ ok: true }` or `{ ok: false, error }`).
2. **Honeypot:** a hidden `company-website` field, positioned off-screen. Real users never fill it. If it arrives filled, the Worker returns a fake success and discards the submission.
3. **Worker** (`worker/index.js`):
   - Validates required fields (`first-name`, `last-name`, `email`, `message`) and email format.
   - Writes a row to the Notion Leads database.
   - Emails info@frontiermfg.ca via Resend, with `reply_to` set to the submitter so you can reply directly.

### Notion Leads database — required schema

The Worker writes these exact property **names and types**. Changing them in Notion will break the write:

| Property  | Type         | Notes |
|-----------|--------------|-------|
| `Name`    | Title        | `first-name` + `last-name` joined |
| `Email`   | Email        | |
| `Company` | Rich text    | optional on the form |
| `Service` | Multi-select | written as a single-item array; new values auto-create options |
| `Message` | Rich text    | |
| `Status`  | Status       | set to `Not started`; **Status options are NOT auto-created** — the option must already exist |

Database ID lives in the `NOTION_DATABASE_ID` secret. The "Website Contact Form" Notion connection must be shared with the database (read/insert/update content).

---

## Environment variables (Worker secrets)

Set in the Cloudflare dashboard: Worker → Settings → Variables and Secrets (all encrypted). They are read at runtime via `env.*`.

| Variable             | Purpose |
|----------------------|---------|
| `NOTION_TOKEN`       | Notion connection access token (`ntn_...`) |
| `NOTION_DATABASE_ID` | Leads database ID |
| `RESEND_API_KEY`     | Resend API key, Sending access (`re_...`) |

Node version for builds is pinned by `.nvmrc` (22).

---

## Local development

```sh
npm install
npm run dev        # Astro dev server at localhost:4321 (static front end only)
```

The dev server does **not** run the Worker, so `/api/contact` won't work under `npm run dev`. To exercise the full Worker + assets locally:

```sh
npm run build              # produce ./dist
npx wrangler dev           # serves dist + worker/index.js together
```

For `/api/contact` to succeed locally you need the three secrets available to wrangler (e.g. a `.dev.vars` file — **do not commit it**).

---

## Deployment

Deployment is driven by Cloudflare Workers Builds, connected to this repo:

- **Push to a non-`main` branch** → `npx wrangler versions upload` → creates a **preview version** with a preview URL. Does **not** affect production traffic.
- **Merge/push to `main`** → `npx wrangler deploy` → promotes to **production**.

Build command: `npm run build` · Output/assets: `./dist`

> Testing tip: a branch's preview alias (`<branch>-frontiermfgwebsite.<subdomain>.workers.dev`) reflects the latest uploaded code. Production only changes when `main` deploys — don't confuse the two when testing.

## Commands

| Command            | Action                                      |
| :----------------- | :------------------------------------------ |
| `npm install`      | Install dependencies                        |
| `npm run dev`      | Astro dev server (front end only)           |
| `npm run build`    | Build static site to `./dist/`              |
| `npx wrangler dev` | Run Worker + assets locally                 |

---

## Theming

"Shop drawing", dark: charcoal ground, steel panels, light linework and one
safety-orange accent. Every colour and font is a token in the `@theme` block
of `src/styles/global.css`, with a comment on each saying what it is for.

**Bands.** Sections alternate between `band-dark` (ink, `#16181B`) and
`band-steel` (`#1E2328`). Components read role variables (`--text`,
`--text-body`, `--text-muted`, `--accent-text`, `--card`, `--line`, `--frame`)
that each band sets; cards take the opposite surface so they stand off the
section behind them. `band-light` is kept as an alias of `band-steel`.

**Type.** Headings are Archivo at `font-stretch: 112%`, weight 800, sentence
case (`.display`, `.h1`, `.h2`, `.h3`). Labels are IBM Plex Mono in caps
(`.label`, `.label-muted`, `.label-text`). Body is IBM Plex Sans.

**Contrast rules** (WCAG AA):

| Use | Token | Ratio |
|---|---|---|
| Body text | `--color-steel-200` | 10.9:1 on ink, 9.6:1 on steel |
| Muted text | `--color-steel-400` | 5.0:1 on steel; not for body copy on `--color-steel-800` strips |
| Orange labels | `--color-safety` | 6.3:1 on ink, 5.6:1 on steel |
| Button text | `--color-ink` on `--color-safety` | 6.5:1 |
| Button hover | `--color-ink` on `--color-safety-hover` | 8.1:1 |

Never put white text on orange.

**Motifs.** `.blueprint` (a faint 32px drafting grid, on heroes and the
assessment band), `.card-head` and `.card-strip` header strips, the "From the
record" boxes (`.record`), ruled cell grids (`.cells`), numbered labels
(`01 / WHAT WE DO`), the hero shop drawing, the footer drawn as a title block,
and the `.hazard` stripe at the top of the closing call-to-action band.

**Motion.** Elements marked `data-reveal` fade and rise once when scrolled
into view (script in `Base.astro`); the example chart's bars grow in; the
calculator's results count up. Page changes use the browser's native
cross-document view transitions (CSS `@view-transition`). All of it is off
under `prefers-reduced-motion`, and content is never hidden if JS doesn't run.

**Photos.** Mike's headshot (`src/assets/mike-wait.jpg`) on Home and About.
No stock robot-arm or generic factory images. A real shop-floor photo would
suit the Home "Who you'll work with" section.

---

## SEO

The site targets manufacturers in the Lower Mainland of BC. Rather than a thin
landing page per city, the regional signal comes from structured data plus one
visible service-area section — region-wide coverage.

**`src/data/site.ts` is the single source of truth.** Business name, address,
phone, and the service-area list live there; the contact page, the footer,
and the JSON-LD all read from it, so the NAP (name / address / phone) that
Google sees can never drift between them.

- **The phone number** is `business.phone` in `src/data/site.ts`, in display
  format. It drives the contact row, the footer, the `tel:` links, and
  `telephone` in the `LocalBusiness` schema. Setting it to `''` cleanly removes
  it from all four.
- **To change the service area**, edit `serviceAreaGroups`. The contact page
  section and the schema's `areaServed` both follow automatically.
- `priceRange` and `foundingYear` are optional and omitted while empty. Only
  fill them with real values — a wrong signal in schema is worse than none.

What is in place:

| Item | Where |
| :--- | :--- |
| Canonical URLs, per-page OG/Twitter cards | `src/layouts/Base.astro` |
| `ProfessionalService` schema, 17 municipalities in `areaServed` | `src/data/schema.ts` |
| `Service` schema | `src/pages/services.astro` |
| `BlogPosting` schema | `src/pages/blog/[...slug].astro` |
| `BreadcrumbList` schema | every inner page, via the `breadcrumb` prop |
| Visible service-area section | `src/pages/contact.astro` (`#service-area`) |
| `robots.txt`, `sitemap.xml` | `public/`, `src/pages/sitemap.xml.ts` |

Validate changes to the structured data with the
[Rich Results Test](https://search.google.com/test/rich-results). Only mark up
what is rendered on the page — Google treats markup for hidden content as a
violation.

**Not covered by this repo:** a Google Business Profile is the largest remaining
local-ranking factor and is set up outside the site. Register the same NAP that
`src/data/site.ts` publishes, or the mismatch works against you.

---

## Email / DNS notes

- Incoming mail: **Google Workspace** (MX → Google). Outgoing transactional mail from the form: **Resend** (sending domain frontiermfg.ca verified; receiving off).
- SPF/DKIM/DMARC configured in Cloudflare DNS. DMARC currently `p=quarantine` (unauthenticated mail is quarantined). Form mail via Resend passes DKIM (selector `resend`) and SPF (`send.frontiermfg.ca`), both aligned to `frontiermfg.ca`.
- Cloudflare SSL/TLS mode must be **Full** or **Full (strict)** — Flexible causes redirect loops.
