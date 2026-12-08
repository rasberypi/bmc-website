# Vantorra Digital — Agency Website

A single-page marketing site for a digital marketing agency, built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS** and **Framer Motion**.

> "Vantorra Digital" and all copy, reviews, logos, statistics and contact details are **placeholders**. Replace them before going live.

---

## Quick start

Requires **Node.js 18.17+**.

```bash
npm install
cp .env.example .env.local   # optional, see "Environment variables"
npm run dev                  # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

Deploy to Netlify: import the repo and Netlify detects Next.js automatically. The contact form uses Netlify Forms, so it only works on Netlify.

---

## Project structure

```
app/
  layout.tsx               Root layout: fonts (Inter + Poppins), SEO & Open Graph metadata
  page.tsx                 Home page: sections in order + JSON-LD structured data
  globals.css              Tailwind layers, reusable classes (.btn-*, .card, .input …)
  opengraph-image.tsx      Auto-generated 1200×630 social share image
components/
  Navbar.tsx               Sticky header, transparent → solid on scroll, mobile menu
  Hero.tsx                 Headline, CTAs, stats line, floating-blob background, animated dashboard card
  TrustBar.tsx             "Trusted by" line + grayscale logo marquee (colour on hover)
  ServicesOverview.tsx     4 pillar cards
  DetailedServices.tsx     6 service cards with 3 sub-services each
  ServiceAreas.tsx         Coverage copy, 24/7 support, region list, stylised map
  About.tsx                Who we are: 15+ years, 100+ projects, customer-centric approach
  StatsCounters.tsx        Count-up numbers on scroll
  SuccessBars.tsx          Progress bars that fill on scroll
  FAQ.tsx                  Accessible animated accordion
  Testimonials.tsx         Review cards + review-platform style badge
  ConsultationForm.tsx     Lead form with client-side validation, SMS consent, honeypot
  Footer.tsx               Links, services, contact, socials, copyright
  ui/                      Reveal (fade-in-up), SectionHeading, Logo, SocialIcons
lib/
  site.ts                  Brand name, contact details, social URLs, nav links
  data.ts                  All section content (services, FAQ, stats, testimonials …)
  validation.ts            Client-side form validation rules
tailwind.config.ts         Brand palette, fonts, shadows, keyframes
```

### Editing content

- **Brand name, phone, email, address, socials:** `lib/site.ts`
- **All section text, stats, FAQs and testimonials:** `lib/data.ts`
- **Colours:** `tailwind.config.ts` (`navy`, `teal`, `coral` scales)

---

## Design system

| Token  | Use                               | Key shade |
| ------ | --------------------------------- | --------- |
| Navy   | Backgrounds, headings, body text  | `#0A1A31` |
| Teal   | Primary brand, buttons, icons     | `#0EA594` |
| Coral  | Accent, CTA button, stars, badges | `#FF7A45` |

Fonts are **Poppins** for headings and **Inter** for body text. `next/font` self-hosts them, so the browser makes no request to Google at runtime.

### Animations
- Each section fades in and moves up as it scrolls into view (`components/ui/Reveal.tsx`).
- Card grids appear one after another using staggered variants.
- Stat numbers count up when they scroll into view (`useInView` + `animate`).
- Progress bars fill, and their percentage counts up, when they scroll into view.
- The FAQ accordion animates its height when it opens and closes.
- The hero has drifting gradient blobs, floating cards and bars that grow.
- Users with `prefers-reduced-motion` get almost no animation (see `globals.css`).

---

## Images

The site ships with **no photos**. Every image spot is a CSS or gradient placeholder, so you have nothing to license. To use real photos:

1. Free sources: [Unsplash](https://unsplash.com), [Pexels](https://pexels.com), [Pixabay](https://pixabay.com). Good searches are "marketing team", "office meeting" and "laptop analytics".
2. Put the files in `public/images/`, or use Unsplash or Pexels URLs. Both domains are already allowed in `next.config.mjs`.
3. Replace the placeholder block in `components/About.tsx` with `next/image`:
   ```tsx
   import Image from "next/image";
   <Image src="/images/team.jpg" alt="Our team" fill className="object-cover" />
   ```
4. Client logos go in `components/TrustBar.tsx`. Replace `PlaceholderLogo` with SVGs.

---

## Form integration

The consultation form uses [Netlify Forms](https://docs.netlify.com/forms/setup/), so there is no backend code.

- `public/__forms.html` holds a hidden copy of the `contact` form. Netlify reads it at deploy time to
  learn the form's fields. **If you add or rename a field, update this file too**, or Netlify will drop it.
- `components/ConsultationForm.tsx` validates the input, then POSTs it URL-encoded to `/__forms.html`.
  It sends these fields:

  | Field          | Value                                             |
  | -------------- | ------------------------------------------------- |
  | `form-name`    | `contact`                                         |
  | `name`         | First and last name combined                      |
  | `email`        | Email address                                     |
  | `phone`        | Phone number                                      |
  | `message`      | Optional project details                          |
  | `smsConsent`   | `Yes` or `No`                                     |
  | `smsConsentAt` | ISO timestamp when consent was given, else empty  |

**Setup**
1. Deploy the site to Netlify. Form detection is on by default for new sites; if it isn't, turn it on
   under **Forms** in the site dashboard.
2. Under **Forms → Form notifications**, add an email notification so each lead is sent to
   `info@bmcdigitalservice.com` (or another inbox).
3. Submissions also appear under **Forms → contact** in the dashboard.

Netlify Forms only works on a Netlify deploy. With `npm run dev` the POST to `/__forms.html` fails and the
form shows its error state; test submissions on a Netlify deploy preview instead.

### Spam and compliance notes
- The form has a hidden **honeypot** field. If a bot fills it in, the submission is silently dropped. Netlify also filters spam with Akismet. For more protection, add Cloudflare Turnstile or hCaptcha.
- **SMS consent** is an optional checkbox and is never required to submit the form. In the US, TCPA rules say consent cannot be a condition of purchase. The form sends the consent flag with a timestamp (`smsConsent`, `smsConsentAt`), so it is kept with each Netlify submission. Have a lawyer review the disclaimer wording for your jurisdiction and for your SMS provider (for example, A2P 10DLC registration).

---

## SEO

- `metadata` in `app/layout.tsx` sets the title template, description, keywords, canonical URL, Open Graph and Twitter card.
- `app/opengraph-image.tsx` generates the social share image at build time.
- `app/page.tsx` includes JSON-LD for `ProfessionalService` and `FAQPage`.
- Set `NEXT_PUBLIC_SITE_URL` in production so canonical and OG URLs are absolute.
- Optional: add `app/sitemap.ts` and `app/robots.ts` once you have more pages.

---

## Environment variables

| Variable                    | Required | Description                                            |
| --------------------------- | -------- | ------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`      | Prod     | Public URL, used for canonical and Open Graph tags     |

---

## Pre-launch checklist

- [ ] Replace the brand name and logo (`lib/site.ts`, `components/ui/Logo.tsx`)
- [ ] Replace placeholder contact details, social links, stats and testimonials with real ones
- [ ] Add real client logos and a team photo
- [ ] Add a Netlify form notification email and test a submission on a deploy preview
- [ ] Add Privacy Policy and Terms pages
- [ ] Set `NEXT_PUBLIC_SITE_URL`
- [ ] Run Lighthouse and fix anything below 90
