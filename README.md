# You Can Be More (BEMORE)

A responsive, editorial homepage for **You Can Be More** — a personal growth platform offering structured mentorship, one-to-one coaching and an ongoing community.

This repository contains the complete homepage implementation for the *You Can Be More — Lovable Homepage Build Brief*. It is a single-page React + Vite build. There are no additional pages, user accounts, dashboards, booking flows, payment systems, or backend services.

## Run locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```

The build is a static Vite bundle in `dist/`. Fonts are self-hosted from `@fontsource`; the page makes no external font or image requests.

### Standalone preview

`preview/youcanbemore-homepage.html` is a self-contained copy of the production build: the stylesheet, JavaScript, the Playfair Display and Inter font files and the favicon are all inlined as data URIs. It opens directly in Chrome (double-click it, or choose **File → Open File…**) with no server, no network connection and no preview proxy, which makes it the quickest way to review the rendered design.

## Content integrity

All visible copy is taken verbatim from **Section 8** of the build brief. The approved hero headline is **“THERE IS MORE IN YOU...”** (with its ellipsis). The brief’s ten numbered sections are represented as nine content sections inside `<main>` plus the footer; the header/navigation sits above them. Their order, headings, paragraphs, CTA labels and punctuation are preserved; nothing has been paraphrased, shortened, expanded or replaced with conversion copy.

The homepage intentionally contains no invented statistics, ratings, client numbers, prices, testimonials, founder credentials, dates, contact details or photographs. Missing real-world assets are clearly identifiable placeholders:

- `[Insert selected participant testimonials and approved photographs.]`
- `[Founder portrait placeholder]`
- `[Insert official email and contact details]`
- `[Insert official social media links]`

CTAs without a supplied destination are visibly marked as placeholders and are not presented as working integrations. “Book a Consultation”, “Meet the Founder” and “Read More Success Stories” are disabled placeholder buttons; the footer’s “Resources”, “Privacy Policy” and “Terms and Conditions” links are placeholder text links.

## Design synthesis

The visual system combines the two Markdown references and treats both inspiration images as structural references only — their people, results, brand marks and fabricated claims are not reproduced.

- **Editorial contrast (SavvyCal reference):** an expressive serif display face paired with a clean grotesk for body, labels and UI; a warm cream paper canvas; a deep forest stage; matte surfaces; generous whitespace; restrained shadows.
- **Atmosphere and focus (Circle reference):** a dark, softly lit stage with a sense of depth and concentration; crisp light/dark contrast; a single restrained accent used with discipline. The blue-purple SaaS CTA system and dashboard-like components were deliberately not imported.
- **Structure (both inspiration images):** clear hero and CTA hierarchy, differentiated offer cards, a founder message, a step-by-step sequence, a testimonial area and a closing CTA. The Divi purple palette and agency-specific content were not adopted.
- **Result:** strict alternation between forest-green emphasis sections and cream content sections. Playfair Display carries the editorial headlines; Inter carries body copy, navigation and controls. Buttons use a modest 8px radius, cards 16px and large panels 24px; pill geometry is reserved for small circular markers rather than controls. Lime is reserved for primary interactive emphasis, and coral appears only as small linework — squiggles, rules, dots and markers. Abstract contour rings and gradients replace stock photography; no fabricated people are shown.

## Accessibility and responsiveness

- One primary H1, semantic landmarks, logical heading order and labelled sections.
- Visible focus states, keyboard-accessible navigation, and a disclosure-style mobile menu with Escape-to-close.
- Decorative SVG is hidden from assistive technology; the page contains no photographic images.
- Reduced-motion preferences disable the hero entrance animation and shorten transitions.
- Fluid `clamp()` typography, responsive grids and stacked cards for desktop, tablet and mobile; no horizontal overflow is intended.
- Colour pairs are selected for adequate contrast; small text is not set in coral or lime on light surfaces.

## Project structure

```
.
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── favicon.svg
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── content/
    │   └── homepage.js
    └── components/
        ├── Button.jsx
        ├── Decorative.jsx
        ├── FounderPortrait.jsx
        ├── FrameworkSteps.jsx
        ├── OfferCard.jsx
        ├── SiteFooter.jsx
        ├── SiteHeader.jsx
        └── TestimonialPanel.jsx
```

`src/content/homepage.js` is the single source of truth for the approved copy. Components are intentionally small and reusable so the homepage can be updated without rewriting layout code.
