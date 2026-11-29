# Haven Properties

A fictional Philippine quiet-luxury real estate and executive rental web application designed to demonstrate product design, editorial UI/UX, and modern frontend engineering.

> **Concept Showcase Disclosure:** All residences, enclaves, pricing (`₱` PHP), and advisory profiles in this repository are realistic fictional demonstration data—no real-world active listings or payment processing are included.

## Tech Stack
- **Framework:** Next.js 15 (App Router) & React 19
- **Language:** TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4 (custom Warm Editorial Light + Deep Espresso design tokens)
- **Typography:** Cormorant Garamond & Plus Jakarta Sans (`next/font/google`)
- **Motion & Icons:** Motion (`motion/react`) & Lucide Icons (`lucide-react`)

## Key Features
- **Unobstructed `65/35` Editorial Split Hero** with on-demand header `SEARCH` overlay
- **Property Discovery (`/properties`):** Buy / Executive Lease mode toggle, instant search, adaptive `₱` PHP price brackets, bedrooms & type filters, sorting, URL query sync, and mobile filter drawer
- **Property Details (`/properties/[slug]`):** Asymmetric `7/5` bento gallery, Deep Espresso fullscreen keyboard lightbox, Philippine Lot & Floor Area (`sqm`) specs, two-chapter architectural narratives, interactive **PHP Mortgage** & **Executive Lease (`2+2`)** estimators, and validated viewing requests
- **Saved Shortlist Drawer:** Persistent `localStorage` shortlist wired directly into `/inquire`
- **Dedicated Concierge Inquiry (`/inquire`), About (`/about`), & Contact + FAQ (`/contact`)**
- **SEO & Accessibility:** Prerendered static/SSG routes, dynamic `generateMetadata`, JSON-LD `Residence` schema, `sitemap.xml`, `robots.txt`, WCAG 2.1 AA focus & `prefers-reduced-motion` support

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
