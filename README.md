# Imran Aziz — Holistic Health Clinic

A premium, modern, and calming website for naturopathic practitioner **Imran Aziz**, built with Next.js 14, React, and Tailwind CSS. Includes inline Cal.com booking, mobile-first responsive design, and bespoke botanical illustration.

---

## ✨ Features

- **Five fully-built pages** — Home, About, Services, Booking, Contact
- **Inline Cal.com booking widget** themed to match the site
- **Bespoke botanical SVG illustration** (no stock photography)
- **Editorial typography** — Fraunces (variable serif) + Manrope
- **Mobile-first responsive layout** with refined breakpoints
- **Subtle animations** — scroll reveals, fade-ups, slow ambient zoom
- **Accessibility** — semantic HTML, focus states, reduced-motion respected by browsers
- **Component-based architecture** — clean, readable, well-commented

## 🛠 Tech Stack

| Layer       | Technology                                |
| ----------- | ----------------------------------------- |
| Framework   | Next.js 14 (App Router)                   |
| UI          | React 18                                  |
| Styling     | Tailwind CSS 3                            |
| Booking     | `@calcom/embed-react` (official Cal.com)  |
| Icons       | `lucide-react`                            |
| Fonts       | Fraunces & Manrope (via `next/font`)      |
| Language    | TypeScript                                |

---

## 🚀 Setup Instructions

### 1. Install dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 2. Configure Cal.com (or Calendly)

Copy the example env file and add your booking link:

```bash
cp .env.local.example .env.local
```

Then edit `.env.local`:

```
NEXT_PUBLIC_CAL_LINK=your-username/your-event-slug
```

> Detailed Cal.com setup is in the **Booking Integration** section below.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 4. Build for production

```bash
npm run build
npm run start
```

Or deploy directly to **Vercel** — connect your repo, add the `NEXT_PUBLIC_CAL_LINK` environment variable, and you're live.

---

## 📅 Booking Integration

The site uses **Cal.com** by default (free tier is generous and the embed is excellent). Calendly instructions are provided as a fallback.

### Option A: Cal.com (recommended)

1. **Create a free account** at [https://cal.com](https://cal.com).
2. **Create one or more event types** in your dashboard:
   - Initial Holistic Consultation (60 min)
   - Follow-up (30 min)
   - Brief Call / Discovery (15 min)
3. **Copy your link.** In Cal.com, your booking link is structured:
   `https://cal.com/USERNAME/EVENT-SLUG`
4. **Set the env variable** in `.env.local`:
   ```
   NEXT_PUBLIC_CAL_LINK=USERNAME/EVENT-SLUG
   ```
   (Just the `username/event-slug` part — no `https://cal.com/` prefix.)
5. **Restart the dev server.** Visit `/booking` and the calendar will appear inline, themed to match the site.

The embed is configured in `app/booking/page.tsx`. The theme variables are mapped to the site palette, so the widget feels native.

### Option B: Calendly (fallback)

If you'd prefer Calendly, replace the `<Cal>` component in `app/booking/page.tsx` with:

```tsx
<iframe
  src="https://calendly.com/YOUR-USERNAME/EVENT?embed_domain=yourdomain.com&hide_gdpr_banner=1&primary_color=556951"
  width="100%"
  height="700"
  frameBorder="0"
  className="rounded-2xl"
  title="Schedule with Imran Aziz"
/>
```

You can drop the `@calcom/embed-react` dependency from `package.json` if you switch to Calendly.

### Booking CTAs across the site

Every CTA button labeled "Book an Appointment", "Book Consultation", or "Schedule" links to `/booking`. The header CTA, hero CTA, and the closing CTA on every content page all route to the same place.

---

## 📁 Project Structure

```
imran-aziz-clinic/
├── app/
│   ├── layout.tsx          # Root layout, fonts, header/footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Design tokens & global styles
│   ├── about/page.tsx      # About page
│   ├── services/page.tsx   # Services & conditions
│   ├── booking/page.tsx    # Cal.com inline booking
│   └── contact/page.tsx    # Contact form & details
├── components/
│   ├── layout/
│   │   ├── Header.tsx      # Sticky nav with mobile menu
│   │   └── Footer.tsx      # Site-wide footer
│   ├── sections/           # Home-page composable sections
│   │   ├── Hero.tsx
│   │   ├── IntroSection.tsx
│   │   ├── ServicesPreview.tsx
│   │   ├── WhyChoose.tsx
│   │   ├── Testimonials.tsx
│   │   └── BookingCTA.tsx
│   └── ui/
│       └── RevealOnScroll.tsx  # IntersectionObserver helper
├── public/                 # Static assets (add favicon, og-image here)
├── tailwind.config.js      # Custom palette & animations
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🎨 Design System

### Color palette

A warm, natural palette inspired by herbalism: cream, sand, sage, and deep forest.

| Token        | Hex      | Use                                |
| ------------ | -------- | ---------------------------------- |
| cream-50     | #FDFBF7  | Page background                    |
| cream-100    | #F8F4ED  | Section backgrounds                |
| sand-200     | #DDD0B8  | Decorative accents                 |
| sage-500     | #556951  | Primary accent (links, eyebrows)   |
| forest-800   | #222C22  | Headlines, primary text            |
| forest-900   | #1A211A  | Footer, dark sections              |

### Typography

- **Fraunces** — display/serif, used for all headings. Variable axes (`opsz`, `SOFT`) used for fine optical adjustments.
- **Manrope** — body sans, clean and modern.

### Tone

Warm, premium, calming. Everything restrained. White space is the key element.

---

## ✏️ Content Editing

All copy lives directly inside the page files:

- **Practitioner bio** — `app/about/page.tsx`
- **Services list** — `app/services/page.tsx` (`SERVICES` and `CONDITIONS` arrays)
- **Testimonials** — `components/sections/Testimonials.tsx` (`TESTIMONIALS` array)
- **Phone number / contact** — search the codebase for `647-887-0704` to update everywhere

> Per the brief, all "Dr." references have been removed from the original content. The practitioner is consistently referred to as **Imran Aziz**, with credentials cited as *Certified Medical Herbalist* and *Certified Natural Health Practitioner*.

---

## 🌐 Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Add `NEXT_PUBLIC_CAL_LINK` in the project's Environment Variables
4. Deploy

### Other platforms

The project is a standard Next.js app — it'll run on Netlify, Render, AWS Amplify, or any Node host. Build with `npm run build` and serve with `npm run start`.

---

## 📝 Connecting the Contact Form

The contact form in `app/contact/page.tsx` currently simulates a successful submission. To wire it to a real backend:

### Option 1: Formspree (easiest)

```tsx
async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  setStatus("submitting");
  await fetch("https://formspree.io/f/YOUR_FORM_ID", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new FormData(e.currentTarget),
  });
  setStatus("success");
}
```

### Option 2: Resend (transactional email API)

Create an API route at `app/api/contact/route.ts` that uses [Resend](https://resend.com) to email submissions to the practitioner. Then `fetch("/api/contact", ...)` from the form.

---

## 🤝 Credits

Designed and built as a turnkey website for **Imran Aziz Holistic Health Clinic**, Brampton, Ontario. Content adapted from the practitioner's source material with all "Dr." references removed per professional accreditation guidelines for non-medical practitioners.

---

## 📄 License

Private — all rights reserved by Imran Aziz Holistic Health Clinic.
