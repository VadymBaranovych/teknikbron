# Teknikbron – bilingual demonstration website

> Українська версія: [README.uk.md](README.uk.md)

**Kunskap utan gränser. / Knowledge without borders.**

A production-grade, bilingual (Swedish / English) corporate website for **Teknikbron**, a *proposed* Swedish organization for IT seminars, software engineering workshops, technology conferences and international knowledge exchange.

> **This is a demonstration website.** All events, dates, venues, speaker profiles, partnerships and contact details are **placeholders** and are labelled as such in the UI. No organization has been registered, and no venues have been booked or speakers invited. Search-engine indexing is **disabled by default** for this reason.

---

## Tech stack

| Concern        | Choice |
| -------------- | ------ |
| Framework      | Next.js 15 (App Router, static generation) |
| Language       | TypeScript (`strict`, `noUncheckedIndexedAccess`) |
| Styling        | Tailwind CSS v4 (CSS-first design tokens in `src/app/globals.css`) |
| Localization   | next-intl v4 (Swedish default at `/`, English at `/en`) |
| Animation      | Motion (`motion/react`) with reduced-motion support |
| Icons          | Lucide React |
| Content        | Typed local TypeScript modules (`src/content/*`) |
| Fonts          | Manrope via `next/font` (self-hosted at build time) |

Runtime dependencies are limited to `next`, `react`, `react-dom`, `next-intl`, `motion` and `lucide-react`. Form validation, class merging and date formatting are implemented without extra libraries.

---

## Getting started

Requirements: **Node.js 20.9+** (Node 22 LTS recommended) and npm.

```bash
npm install
cp .env.example .env.local   # optional, see "Environment variables"
npm run dev                  # http://localhost:3000  (Swedish)
                             # http://localhost:3000/en (English)
```

### Commands

| Command              | Purpose |
| -------------------- | ------- |
| `npm run dev`        | Development server with hot reload |
| `npm run build`      | Production build (all pages are statically generated) |
| `npm run start`      | Serve the production build |
| `npm run lint`       | ESLint (`next/core-web-vitals` + `next/typescript`) |
| `npm run typecheck`  | TypeScript, no emit |
| `npm run check:i18n` | Verifies that `en.json` has exactly the same keys as `sv.json` |
| `npm run check`      | All of the above, in order |

### Environment variables

| Variable | Default | Description |
| -------- | ------- | ----------- |
| `NEXT_PUBLIC_SITE_URL` | `https://teknikbron.example` | Public origin. Used for canonical URLs, Open Graph, sitemap and robots. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | `false` | When not `true`, `robots.txt` disallows all crawlers and every page sends `noindex`. Turn on only when real, verified content is published. |
| `NEXT_PUBLIC_FORM_ENDPOINT` | *(unset)* | When set, all forms POST JSON to this URL. When unset, forms run in **demo mode** (see below). |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | *(unset)* | Token from Google Search Console ("HTML tag" method). Adds the verification `<meta>` tag. |

---

## Project structure

```
messages/                 UI strings: sv.json (source of truth), en.json
public/
  brand/                  Logo files (SVG): horizontal + icon, light + dark, favicon
  images/                 Placeholder imagery (replace with licensed photography)
  og/                     Open Graph images per locale (1200×630)
scripts/check-messages.mjs
src/
  app/
    [locale]/             All localized routes
      page.tsx            Homepage
      about/  events/  events/[slug]/  experts/  news/  news/[slug]/  contact/  privacy/
      [...rest]/          Catch-all → localized 404
      layout.tsx          <html lang>, fonts, header, footer, providers
    icon.svg, apple-icon.png   Favicons (file-based metadata)
    sitemap.ts, robots.ts
    globals.css           Tailwind v4 + design tokens
  components/
    brand/   layout/   ui/   home/   events/   news/   experts/   forms/
  content/                Typed content: events, articles, experts, focus areas, site, images
  i18n/                   next-intl routing, navigation helpers, request config
  lib/                    metadata, formatting, validation, submission, utilities
  middleware.ts           Locale routing
```

---

## Design system

Tokens live in `src/app/globals.css` (`@theme`) and are available as Tailwind utilities:

| Token | Value | Utility examples |
| ----- | ----- | ---------------- |
| Navy | `#101F30` | `bg-navy`, `text-navy` |
| Mint (accent) | `#63CBBE` | `bg-mint`, `text-mint` (on dark backgrounds) |
| Mint ink | `#22695F` | `text-mint-ink` – mint darkened for text on light backgrounds (5.8:1 on off-white) |
| Off-white | `#F1F3EF` | `bg-paper` |
| Gold | `#D3AA6D` | `text-gold`, placeholder/demo markers |
| Muted text | `#4A5868` | `text-muted` (6.5:1 on off-white) |

Type scale: `text-display`, `text-headline`, `text-title`, `text-lead` (fluid `clamp()` sizes).
Custom utilities: `container-site`, `eyebrow`, `link-underline`, `select-chevron`.

Layout language: asymmetric 12-column editorial grids, hairline rules instead of card shadows, square corners, generous whitespace and restrained motion.

### Logo

The mark is a suspension-bridge arch whose cable anchors are network nodes – a bridge built from connections.

- `public/brand/teknikbron-logo-horizontal.svg` – horizontal lockup, light backgrounds
- `public/brand/teknikbron-logo-horizontal-dark.svg` – horizontal lockup on navy
- `public/brand/teknikbron-icon.svg` / `teknikbron-icon-dark.svg` – standalone icon
- `public/brand/teknikbron-favicon.svg`, `src/app/icon.svg`, `src/app/apple-icon.png` – favicons
- `src/components/brand/Logo.tsx` – React component used in header and footer

The SVG lockups use live text set in Manrope. Before handing the files to print or external partners, convert the text to outlines in a vector editor.

---

## Localization

- Swedish (`sv`) is the default and is served without a prefix (`/events`). English is served at `/en/...`.
- Automatic browser-language detection is **off** on purpose, and no locale cookie is set. The site sets **no cookies at all**.
- The **SV / EN** switcher (utility bar, mobile menu and footer) links to the *same page* in the other language, including event and article detail pages.
- UI strings live in `messages/*.json`. Long-form content (events, articles, experts) is localized inside the typed content files (`{ sv: "...", en: "..." }`), so TypeScript fails the build if a translation is missing.
- Message keys are type-checked through `src/global.d.ts`: a typo in `t("...")` is a compile error.
- Metadata (title, description, canonical, `hreflang` alternates, Open Graph locale and image) is generated per language in `src/lib/metadata.ts`.

**Ukrainian (`uk`) – temporary preview locale.** Served at `/uk/...` and shown as a third option in the switcher. It is excluded from `hreflang`, the sitemap and Open Graph alternates, every `uk` page sends `noindex`, and a banner marks it as a preview. To remove it: delete `"uk"` from `locales` and `PREVIEW_LOCALES` in `src/i18n/routing.ts` and delete `messages/uk.json`. The `uk` entries left in content files are then ignored (the `Localized` type allows them) and can be deleted whenever convenient.

**Adding a language:** add the locale to `src/i18n/routing.ts`, create `messages/<locale>.json`, extend the `Localized` type in `src/content/types.ts` (TypeScript will then point to every missing translation), and add an OG image in `public/og/`.

---

## Content management

All content is typed TypeScript. Change a file, and the site rebuilds; TypeScript flags missing or invalid fields.

### Events – `src/content/events.ts`

```ts
{
  slug: "architecture-forum-2027",      // URL: /events/architecture-forum-2027
  status: "preliminary",
  format: "conference",                  // conference | workshop | seminar | roundtable
  title:   { sv: "...", en: "..." },
  summary: { sv: "...", en: "..." },
  description: { sv: ["paragraph", ...], en: ["paragraph", ...] },
  startDate: "2027-03-17T13:00:00+01:00", // ISO 8601 with Stockholm offset, start of first day
  endDate:   "2027-03-18T18:00:00+01:00", // end of last day (multi-day events are supported)
  registrationDeadline: "2027-03-03",    // YYYY-MM-DD
  city, venue, venueInfo, language,      // localized strings
  level: "intermediate",                 // all | intermediate | advanced
  capacity: 250,
  focusAreas: ["software-architecture"], // ids from focus-areas.ts
  topics, audience, outcomes, included,  // { sv: [...], en: [...] }
  prerequisites?: { sv: [...], en: [...] },
  pricing: [{ name: { sv, en }, price: { sv: "5 900 kr", en: "SEK 5,900" }, note?: { sv, en } }],
                                          // first tier is shown as the "from" price
  programme: [{
    date: "2027-03-17",
    title: { sv, en },
    items: [{ time: "09:30", endTime?: "10:15", title: { sv, en }, description?: { sv, en },
              speakerId?: "demo-01", kind?: "session" | "break" }],
  }],
  speakerIds: ["demo-01"],               // ids from experts.ts
  faq: [{ question: { sv, en }, answer: { sv, en } }],
  image: "auditorium",                   // key from images.ts
}
```

Events are sorted by date automatically. Pages, the sitemap and static params are generated from this list.

### Articles – `src/content/articles.ts`

Each article has `slug`, `category` (`insight | engineering | community | security`), `publishedAt`, `readingMinutes`, `author`, `title`, `excerpt`, `image` and a localized `body` made of blocks:

```ts
{ type: "p", text: "..." }
{ type: "h2", text: "..." }
{ type: "quote", text: "..." }
{ type: "list", items: ["...", "..."] }
```

Related articles are picked automatically (same category first, then most recent). To move to MDX later, keep the `Article` metadata shape and replace `ArticleBody` with an MDX renderer.

### Experts – `src/content/experts.ts`

All six profiles are **demonstration profiles** (`isDemo: true`) shown with a numbered monogram instead of a portrait and a visible "Demo profile" badge. Replace them only with confirmed speakers who have given written consent. If you add real portraits, extend the `Expert` type with an image field and render it in `ExpertCard`.

### Organization details – `src/content/site.ts`

Email, phone, address and registration status. All values are placeholders using the reserved `.example` domain, so they are shown as text, not as `mailto:`/`tel:` links. When real details exist, update them here and consider turning them into links in `Footer`, `ContactCta` and the contact page.

### Images – `src/content/images.ts`

The photos are **illustrative stock images from Unsplash**, free to use under the [Unsplash License](https://unsplash.com/license). They do not show Teknikbron events, and the site says so (day-strip note and the photo credits on the About page). They are served directly from the Unsplash CDN in the right size by `src/lib/image-loader.ts` (configured in `next.config.ts`).

To use your own event photography: put the files in `public/images/` and change `src` for the relevant key in `images.ts` to `/images/<file>.jpg`, then update `alt` in every language and the `credit`.

### UI text – `messages/*.json`

Edit every locale file and run `npm run check:i18n`.

---

## Functionality that requires a backend

| Feature | Current behaviour | What is needed in production |
| ------- | ----------------- | ---------------------------- |
| Contact form (`/contact`) | Validated in the browser; **demo mode** shows a success message and sends nothing | An endpoint that receives the message, validates it again on the server, protects against spam (rate limiting, honeypot or CAPTCHA) and delivers it (email/CRM) |
| Newsletter signup | Demo mode | A newsletter provider with **double opt-in** and unsubscribe handling |
| Event interest registration | Demo mode | Registration storage, confirmation emails, capacity handling and (optionally) payment |
| Event and article publishing | Typed files in the repository | Optional: a headless CMS if non-developers need to edit content |
| Analytics | None (no cookies) | If added: a cookie-less tool, or a consent banner plus a privacy policy update |

**Connecting a real endpoint:** set `NEXT_PUBLIC_FORM_ENDPOINT` to an HTTPS URL that accepts `POST` with a JSON body. Each request includes a `kind` field (`contact`, `newsletter` or `event-registration`) plus the form fields. Any non-2xx response shows a localized error message. The logic lives in `src/lib/submit.ts`, and validation rules in `src/lib/validation.ts`. Mirror those rules on the server.

The privacy policy (`/privacy`) is a **draft** and must be reviewed by a lawyer before launch.

---

## Accessibility

Built to WCAG 2.2 AA principles:

- Semantic landmarks (`header`, `nav`, `main`, `footer`, `article`, `aside`), one `h1` per page and a logical heading order
- A skip link to the main content and visible `:focus-visible` outlines on light and dark backgrounds
- Colour pairs verified for contrast (body text ≥ 4.5:1; see the design tokens above)
- Mobile menu: `aria-expanded` / `aria-controls`, focus moves into the menu, focus is trapped, Escape closes it and returns focus, and scrolling is locked while it is open
- Forms: explicit labels, required indicators with screen-reader text, `aria-invalid`, `aria-describedby` error messages, a focusable error summary and `aria-live` status messages, all localized
- `lang` on `<html>` follows the active locale, and the language links carry `hreflang`/`lang`
- Reduced motion: Motion respects `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`, and `Reveal` renders statically), and CSS transitions and smooth scrolling are disabled as well
- Placeholder content is labelled in text, not only by colour

## SEO

- Per-page localized `title`, `description`, canonical URL and `hreflang` alternates (`sv-SE`, `en`, `x-default`)
- Open Graph and Twitter cards; event and article pages use their photo as the share image
- `sitemap.xml` with language alternates for every page, event and article (preview locales excluded)
- `robots.txt` and `noindex` controlled by `NEXT_PUBLIC_ALLOW_INDEXING`
- JSON-LD: `Organization` + `WebSite` on every page, `BreadcrumbList` on event and article pages, `Article` on articles
- JSON-LD `Event` is emitted **only for events with `status: "confirmed"`** (`src/lib/structured-data.ts`). Placeholder events are never presented to search engines as real events; set an event to `"confirmed"` once its date, venue and programme are real.
- Google Search Console verification via `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`

### Getting found on Google

1. Deploy to a real domain (see below) and set `NEXT_PUBLIC_SITE_URL` to it.
2. Set `NEXT_PUBLIC_ALLOW_INDEXING=true` and redeploy.
3. In [Google Search Console](https://search.google.com/search-console) add the domain, verify it (DNS record or `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), then submit `https://<your-domain>/sitemap.xml`.
4. Optionally do the same in Bing Webmaster Tools (it can import from Search Console).

Indexing usually takes from a few days to a few weeks. Searches for the brand name are matched first; for event searches, confirmed events with structured data help most.

---

## Deployment

The site is fully static apart from the middleware, so it runs on any Next.js host.

### Vercel (recommended)

1. Push the repository to GitHub, GitLab or Bitbucket.
2. Import it in Vercel. The framework preset is detected automatically.
3. Set the environment variables (`NEXT_PUBLIC_SITE_URL`, and the others when ready).
4. Deploy. Add your custom domain and update `NEXT_PUBLIC_SITE_URL` to match.

### Self-hosted (Node.js)

```bash
npm ci
npm run build
NODE_ENV=production npm run start   # listens on port 3000 (set PORT to change)
```

Run it behind a reverse proxy (nginx or Caddy) with HTTPS, or in a container built from the official `node:22-alpine` image.

### Pre-launch checklist

- [ ] Real organization details in `src/content/site.ts`
- [ ] Confirmed events, venues and speakers (with consent), and demo profiles removed
- [ ] Own event photography replacing the Unsplash stock images (or keep them with the credits)
- [ ] Ukrainian preview locale removed (see Localization)
- [ ] Form backend connected and tested (`NEXT_PUBLIC_FORM_ENDPOINT`)
- [ ] Privacy policy reviewed by a lawyer
- [ ] Logo text converted to outlines for print use
- [ ] `NEXT_PUBLIC_ALLOW_INDEXING=true` and the correct `NEXT_PUBLIC_SITE_URL`
- [ ] `npm run check` passes
