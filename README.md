# Supreme Roofing

Production-ready premium roofing company homepage — a portfolio demonstration built with Next.js, React, Tailwind CSS, and Framer Motion.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **React 19** · **Tailwind CSS v4** · **Framer Motion** · **Lenis**
- **React Hook Form + Zod** · **Lucide React**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Rebranding for Any Contractor

All editable business content lives in **`lib/site-config.ts`**:

| Config block | Contents |
|---|---|
| `COMPANY` | Name, phone, email, address, hours, social links |
| `CTAS` | Button labels and hrefs |
| `NAV_LINKS` / `FOOTER_LINKS` | Navigation |
| `HERO` | Headline, copy, background media |
| `TRUST_SECTION` | Stats, logos |
| `SERVICES_SECTION` | Service cards |
| `WHY_US_SECTION` | Value propositions |
| `PROCESS_SECTION` | Process steps |
| `GALLERY_SECTION` | Before/after projects |
| `REVIEWS_SECTION` | Testimonials |
| `FAQ_SECTION` | Questions & answers |
| `CONTACT_SECTION` | Form options & copy |
| `FOOTER_SECTION` | Footer tagline |

Change configuration and content — not components — to launch a new client site.

## Project Structure

```
app/                 Layout, page, globals, SEO routes
components/
  layout/            Header, Footer, SmoothScroll
  sections/          Homepage sections
  seo/               JSON-LD
  ui/                Design system & reusable primitives
hooks/               Animation & counter hooks
lib/
  site-config.ts     ← Single source of truth for all content
  animations.ts      Framer Motion variants
  seo.ts             Structured data helpers
  utils.ts           Utilities
types/               Shared TypeScript interfaces
```

## Homepage Sections

1. Hero · 2. Trust · 3. Services · 4. Why Choose Us · 5. Process · 6. Gallery · 7. Testimonials · 8. FAQ · 9. Contact · 10. Footer

## Demo Disclaimer

Supreme Roofing is a fictional premium brand for design portfolio purposes. All contact details, reviews, and projects are demonstration content.
