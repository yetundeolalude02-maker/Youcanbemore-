# You Can Be More (BEMORE) — Website

Responsive multi-page website for the You Can Be More personal growth and development platform.
Brand line: *You can start where you are and grow into more.*

## Pages

| File | Page | Content |
|---|---|---|
| `index.html` | Home | Two-column hero (headline, tagline, intro, CTAs + photograph), The Problem, Our Belief, How We Help You Grow (pathway overview cards → linked pages), The B.E.M.O.R.E. Framework, What Becoming More Can Look Like, Real People. Real Growth. (testimonial teaser → Success Stories), A Message From the Founder (teaser → About), Final CTA |
| `about.html` | About Us | Our Belief (growth philosophy), A Message From the Founder, Meet the Founder – Coach Yetunde Oloyede |
| `programmes.html` | Programmes | BEMORE Blueprint + One-on-One Coaching (full blocks) |
| `community.html` | Community | BEMORE Community block + content placeholder |
| `success-stories.html` | Success Stories | Real People. Real Growth. + Cohort 1 testimonials |
| `resources.html` | Resources | Structured placeholder grid (awaiting owner content) |
| `contact.html` | Contact Us | Contact + social media placeholders |

## Shared files

- `styles.css` — the BEMORE design system (warm red/orange brand palette, Fraunces + Inter).
- `main.js` — sticky header, mobile menu, scroll-reveal (vanilla JS, no dependencies).
- `assets/` — official YCM logo, favicon, founder portrait, hero photograph and
  placeholder photography.
- `BEMORE-Preview.html` — self-contained Chrome preview of the Home page (CSS/JS/images embedded).
- `previews/` — self-contained Chrome previews of all 7 pages (open `previews/index.html`;
  nav links open the sibling preview files).

## Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Brand colours (sampled from owner's flyer & logo)

| Role | Hex |
|---|---|
| Brand red (buttons, final CTA) | `#900000` |
| Deep brand red (headings) | `#761201` |
| Bright red (hover) | `#A81B00` |
| Brand orange (accents, glows) | `#FF9C00` / `#E8850C` |
| Brand gold (decorative accents) | `#E8A33D` |
| Brand black (dark sections, footer) | `#150706` / `#0A0403` |
| Warm cream (page background) | `#FBF5EE` |

## Content integrity

All website copy is reproduced exactly from the supplied source document and owner
additions (founder bio, Cohort 1 testimonials, brand statement). Bracketed
placeholders are retained where content has not yet been supplied. No testimonials,
statistics, prices, logos, or contact details were invented.

## Still needed from the project owner

- Official email/contact details and social media links (footer + Contact page).
- Resources page content (articles, guides, tools, downloads).
- Community page details (events, gatherings, joining information).
- Confirmation of CTA destinations once booking/community pages exist.
