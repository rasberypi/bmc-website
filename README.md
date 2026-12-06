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

Deploy to Vercel, Netlify, or any Node host. On Vercel you just import the repo, and no configuration is needed.

---

## Project structure

```
app/
  layout.tsx               Root layout: fonts (Inter + Poppins), SEO & Open Graph metadata
  page.tsx                 Home page: sections in order + JSON-LD structured data
  globals.css              Tailwind layers, reusable classes (.btn-*, .card, .input …)
  opengraph-image.tsx      Auto-generated 1200×630 social share image
  api/contact/route.ts       Default form backend (server-side validation)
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
  validation.ts            Form validation shared by client and API route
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

The form posts JSON to `NEXT_PUBLIC_FORM_ENDPOINT`. If you don't set it, it uses `/api/contact`.

The payload looks like this:
```json
{ "firstName": "", "lastName": "", "email": "", "phone": "", "smsConsent": true, "source": "Website consultation form" }
```

### Option A: Formspree (no backend code)
1. Create a form at [formspree.io](https://formspree.io) and copy its endpoint.
2. Add it to `.env.local`, or to your host's environment variables:
   ```
   NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/your_form_id
   ```
3. Restart or redeploy. Submissions now go straight to Formspree, which emails them to you.

### Option B: Built-in API route (custom backend)
Leave `NEXT_PUBLIC_FORM_ENDPOINT` empty. Submissions go to `app/api/contact/route.ts`. That route:
- validates the input again on the server, using the same rules as the client,
- returns `400` with field errors if the data is invalid,
- calls `deliverLead()`, which emails the lead with [Resend](https://resend.com).

**Setting up Resend email delivery**
1. Create a Resend account and an API key at https://resend.com/api-keys.
2. Create `.env.local` (it is git-ignored) with:
   ```
   RESEND_API_KEY=re_xxxxxxxx
   LEAD_TO_EMAIL=info@bmcdigitalservice.com
   ```
3. Verify `bmcdigitalservice.com` under **Domains** in Resend (add the DNS records it shows), then add
   `LEAD_FROM_EMAIL="BMC Digital Website <website@bmcdigitalservice.com>"`.
   Until the domain is verified, leave `LEAD_FROM_EMAIL` empty: the test sender `onboarding@resend.dev`
   is used, and it only delivers to the email address of your Resend account.
4. Restart `npm run dev` (or redeploy, adding the same variables in your host's settings).

Each lead arrives as a formatted email; **Reply** goes straight to the visitor. Without `RESEND_API_KEY`,
development logs the lead to the terminal instead, and production returns an error so leads are never
silently lost.

You can do the same with SendGrid or Postmark, a CRM API such as HubSpot or Pipedrive, or a database insert.

### Spam and compliance notes
- The form has a hidden **honeypot** field. If a bot fills it in, the submission is silently dropped. For more protection, add Cloudflare Turnstile or hCaptcha.
- **SMS consent** is an optional checkbox and is never required to submit the form. In the US, TCPA rules say consent cannot be a condition of purchase. Store the consent flag with a timestamp. Have a lawyer review the disclaimer wording for your jurisdiction and for your SMS provider (for example, A2P 10DLC registration).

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
| `NEXT_PUBLIC_FORM_ENDPOINT` | No       | Formspree URL. If empty, the form uses `/api/contact` |

---

## Pre-launch checklist

- [ ] Replace the brand name and logo (`lib/site.ts`, `components/ui/Logo.tsx`)
- [ ] Replace placeholder contact details, social links, stats and testimonials with real ones
- [ ] Add real client logos and a team photo
- [ ] Connect the form (Formspree, or `deliverLead()`) and test a submission
- [ ] Add Privacy Policy and Terms pages
- [ ] Set `NEXT_PUBLIC_SITE_URL`
- [ ] Run Lighthouse and fix anything below 90
