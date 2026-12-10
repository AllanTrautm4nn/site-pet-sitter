# Pet Sitter · Veterinary & Grooming Website

**English** · [Português](README.pt-BR.md)

A responsive, conversion-focused website for a home-visit veterinarian, with an online booking flow that hands off to WhatsApp, a live "open now / on call" clock, grooming price simulator and Táxi Dog fee calculator.

**Live demo:** https://nimble-meerkat-0934dc.netlify.app

> **Demo project.** Built as a proposal for a real client. Some content is placeholder data (professional license number, city, testimonials, some prices) and is marked `DEMONSTRAÇÃO` in the config files.

![Home page on desktop](docs/home-desktop.jpg)

<p align="center">
  <img src="docs/booking-desktop.jpg" alt="Booking flow with live summary" width="68%">
  &nbsp;
  <img src="docs/home-mobile.jpg" alt="Home page on mobile" width="24%">
</p>

## Features

- **4-step booking wizard:** service, date and time, tutor and pet details, review. Required fields are validated per step. The address is only required for home visits or Táxi Dog.
- **WhatsApp hand-off:** builds a formatted message and opens `wa.me`. The page makes clear the slot is only confirmed when the team replies. No data is stored.
- **Configurable calendar:** per-service weekdays, hours, slot interval, minimum notice, booking window, holidays and blocked dates. Past dates are disabled using the business time zone (`America/Campo_Grande`).
- **Live hours panel:** shows business hours, after-hours on-call or 24h on-call (Sundays and holidays) in real time.
- **Grooming:** prices by pet size, add-ons, packages and a Táxi Dog fee estimate by distance.
- **Responsive and accessible:** checked at 360, 768 and 1440 px. Semantic HTML, keyboard focus styles, `aria-live` updates, `prefers-reduced-motion` support.
- **SEO:** per-page metadata, Open Graph image, `sitemap.xml`, `robots.txt` and `VeterinaryCare` JSON-LD.
- **Details:** scroll reveal animations and a fading paw-print cursor trail on cards (mouse only).

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4 (`@theme` design tokens), Lucide icons, `next/font` |
| Testing | Vitest (unit), Playwright (end-to-end smoke tests) |
| Quality | ESLint, `npm audit` (0 vulnerabilities) |
| Hosting | Static export on Netlify, with security headers |

## Technical decisions

- **Static export (`output: "export"`).** The site needs no server, so it is fast, cheap to host and has a minimal attack surface. Moving to a backend later only means removing that option.
- **WhatsApp instead of a booking backend.** The client already works through WhatsApp. The booking flow organizes the request and the team confirms it, without accounts or a database. An `AvailabilityProvider` interface in `src/lib/availability.ts` is ready to plug in real availability later.
- **Single source of business data.** Phone number, hours, services, prices and texts live in `src/config/`, so content changes never touch components.
- **Security headers** (`public/_headers`): HSTS, a strict Content-Security-Policy (no third-party scripts), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` and `Permissions-Policy`.
- **Tests that cover the business rules:** time slot generation, date limits, holidays, form validation and the exact WhatsApp message. The e2e test covers navigation, the mobile menu, full booking flows and horizontal overflow on three screen sizes.

## Getting started

Requires [Node.js 20+](https://nodejs.org/).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # generates the static site in out/
npm start          # serves out/ on http://localhost:3000
```

## Tests

```bash
npm test           # unit tests (Vitest)
npm run lint
```

End-to-end smoke test (with the built site running via `npm start`):

```bash
npm i -D playwright && npx playwright install chromium
BASE_URL=http://localhost:3000 npm run test:e2e
```

On Windows PowerShell: `$env:BASE_URL="http://localhost:3000"; npm run test:e2e`

## Configuration

| What | File |
| --- | --- |
| Name, WhatsApp number, Instagram, hours, holidays, domain, footer credit | `src/config/site.ts` |
| Services, booking schedule per service, blocked dates | `src/config/services.ts` |
| Grooming prices, add-ons, Táxi Dog fees | `src/config/grooming.ts` |
| Vet profile, FAQ, testimonials | `src/config/content.ts` |
| Colors and fonts | `src/app/globals.css` |

## Project structure

```
src/
  app/          pages: home, services, grooming, about, booking, contact (+ SEO)
  components/   layout, page sections, booking wizard, UI primitives
  config/       business data (edit here)
  lib/          scheduling rules, validation, pricing, WhatsApp message
tests/          unit and end-to-end tests
public/         images, brand assets, _headers
```

## Author

Developed by **ValimTech Soluções em Informática** · [@AllanTrautm4nn](https://github.com/AllanTrautm4nn)
