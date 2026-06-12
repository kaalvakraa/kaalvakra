# KaalVakra

> *"Where the wheel of time meets the seeker's fate."*
> *"जहाँ काल का चक्र साधक के भाग्य से मिलता है।"*

A full-stack astrology and spiritual consultation platform built with Next.js 14, Supabase, Razorpay, Stripe, and Resend.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS + CSS Variables |
| 3D / Canvas | Three.js |
| Auth | NextAuth.js v5 (Google OAuth) |
| Database | Supabase (PostgreSQL + RLS) |
| Payments (India) | Razorpay |
| Payments (Intl) | Stripe |
| Email | Resend |
| Hosting | Vercel |
| CDN / Security | Cloudflare |
| Monitoring | Sentry |

---

## Local Development

### Prerequisites
- Node.js 18+
- A Supabase project
- Google OAuth credentials
- Razorpay and/or Stripe accounts

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/kaalvakra.git
cd kaalvakra
npm install
```

### 2. Configure Environment

```bash
cp .env.local.example .env.local
```

Fill in all values in `.env.local` (see `.env.local.example` for all variables).

### 3. Set up Database

In your Supabase project dashboard → SQL Editor, run the contents of `supabase/schema.sql`. This creates all tables, RLS policies, and seeds default services and sample blog posts.

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Project Structure

```
kaalvakra/
├── app/                    # Next.js App Router
│   ├── layout.tsx          # Root layout (fonts, metadata, providers)
│   ├── page.tsx            # Home page
│   ├── HeroSection.tsx     # Hero client component
│   ├── blogs/              # Blog archive + individual posts
│   ├── book/               # Booking page (auth-gated)
│   ├── dashboard/          # User dashboard
│   ├── admin/              # Admin CMS (protected)
│   ├── auth/signin/        # Custom sign-in page
│   ├── privacy/            # Privacy Policy
│   ├── terms/              # Terms of Service
│   ├── cookies/            # Cookie Policy
│   └── api/                # API routes
│       ├── auth/           # NextAuth handler
│       ├── bookings/       # Booking CRUD
│       ├── user/           # User profile
│       ├── payment/        # Razorpay + Stripe
│       ├── admin/          # Admin APIs
│       └── revalidate/     # ISR revalidation
├── components/
│   ├── CosmosCanvas.tsx    # Three.js cosmic background
│   ├── Nav.tsx             # Fixed navigation
│   ├── Footer.tsx
│   ├── ServiceCard.tsx
│   ├── BookingForm.tsx     # Multi-step booking form
│   ├── BlogCard.tsx
│   ├── AuthGuard.tsx
│   ├── CookieBanner.tsx
│   ├── SriYantra.tsx       # Animated SVG yantra
│   └── admin/              # Admin-specific components
├── lib/
│   ├── auth.ts             # NextAuth config
│   ├── supabase.ts         # Supabase clients
│   ├── razorpay.ts         # Razorpay utils
│   ├── stripe.ts           # Stripe client
│   ├── email.ts            # Resend email templates
│   ├── rateLimit.ts        # In-memory rate limiter
│   ├── LanguageContext.tsx # EN/HI language toggle
│   └── types.ts            # TypeScript interfaces
├── public/
│   ├── images/logo.png
│   └── videos/             # hero.mp4, services.mp4, contact.mp4
├── supabase/schema.sql     # Database schema + seed data
├── middleware.ts           # Security headers + admin protection
└── .env.local.example      # Environment template
```

---

## Features

- **Home** — Full-screen video hero with Three.js cosmos, Sri Yantra, services grid, contact
- **Blogs** — Bilingual blog with category filtering, ISR revalidation
- **Book a Reading** — 3-step form: service selection → birth details → payment
- **User Dashboard** — Profile management + booking history
- **Admin CMS** — Booking management, blog editor, service/pricing editor
- **EN/HI Language Toggle** — All text bilingual, stored in localStorage
- **Payments** — Razorpay (INR) + Stripe (USD) with server-side verification
- **Security** — CSP headers, rate limiting, IP-based admin protection, RLS

---

## Available Scripts

```bash
npm run dev     # Start development server
npm run build   # Production build
npm run start   # Start production server
npm run lint    # Run ESLint
```

---

## Video Assets

Place these files in `/public/videos/`:
- `hero.mp4` — Nataraja / cosmic dance (provided)
- `services.mp4` — Shiva/Kamakhya divine scene (provided)
- `contact.mp4` — Golden Trishul symbol (provided)

If videos are absent, a CSS gradient fallback activates automatically.

---

*See `DEPLOYMENT.md` for step-by-step Vercel + Cloudflare deployment instructions.*
