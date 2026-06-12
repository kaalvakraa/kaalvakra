# KaalVakra — Project PRD

## Original Problem Statement
Create the KaalVakra website from the provided spec (KaalVakra_EmergentAI_Prompt.md) and assets (logo + 3 videos). Make all files ready to push to GitHub. Create step-by-step implementation and deployment documentation.

## Architecture

### Tech Stack
- **Framework**: Next.js 14 (App Router, TypeScript)
- **Styling**: Tailwind CSS + CSS Custom Properties
- **3D Canvas**: Three.js (CosmosCanvas)
- **Auth**: NextAuth.js v5 Beta — Google OAuth, JWT strategy
- **Database**: Supabase (PostgreSQL + RLS)
- **Payments**: Razorpay (INR) + Stripe (USD)
- **Email**: Resend
- **Hosting**: Vercel (recommended)
- **CDN/Security**: Cloudflare (recommended)
- **Monitoring**: Sentry (optional)

### Project Location
`/app/kaalvakra/` — standalone Next.js project, ready to push to GitHub

## User Personas
1. **Seeker (End User)** — browses services, books a reading, views history on dashboard
2. **Admin (KaalVakra Practitioner)** — manages bookings, publishes blogs, edits services/pricing
3. **Visitor** — reads blog posts, browses services, uses language toggle

## Core Requirements (Static)
- [x] Bilingual EN/HI language toggle (localStorage persisted)
- [x] Dark cosmic aesthetic (#06040e void background, gold accents)
- [x] Three.js cosmic canvas (3 particle layers, fog planes, icosahedron, mouse parallax)
- [x] Video hero section with parallax
- [x] Animated Sri Yantra SVG
- [x] Google OAuth sign-in only
- [x] Multi-step booking form (service → birth details → payment)
- [x] Razorpay (INR) + Stripe (USD) dual payment
- [x] Server-side payment verification (signature check)
- [x] Booking confirmation + admin alert emails via Resend
- [x] User dashboard (profile + booking history)
- [x] Admin CMS (bookings, blogs, services)
- [x] ISR revalidation (blog: 30min, home: 1hr)
- [x] CSP headers + rate limiting + IP-based admin protection
- [x] RLS on Supabase tables
- [x] Legal pages (Privacy, Terms, Cookies)
- [x] Cookie consent banner

## What's Been Implemented (as of initial build)
- **2025-01**: Full project scaffold — 69 files, zero TypeScript errors, git committed on `main`

## Supabase Tables
- `users` — auth + birth profile
- `services` — 6 default services pre-seeded
- `bookings` — full booking lifecycle
- `blog_posts` — 3 sample posts pre-seeded

## Priority Backlog

### P0 (Required before go-live)
- Fill `.env.local` with real credentials
- Run `supabase/schema.sql` in Supabase SQL editor
- Set up Google OAuth redirect URIs for production domain
- Configure Razorpay + Stripe webhooks pointing to production URL
- Verify Resend sending domain (kaalvakra.com)
- Set `ADMIN_EMAIL` + `ADMIN_ALLOWED_IP` in Vercel env vars

### P1 (Nice to have)
- Blog rich text editor (replace textarea with TipTap or similar)
- Booking calendar (visual slot picker rather than date+dropdown)
- Zodiac sign detection from DOB
- WhatsApp notification integration
- Analytics (Vercel Analytics or Plausible)

### P2 (Future)
- Course/recorded content sales
- Affiliate referral system
- Subscription memberships
- Mobile app (React Native)

## Next Tasks
1. Push to GitHub: `git remote add origin <your-repo-url> && git push -u origin main`
2. Follow DEPLOYMENT.md steps 1–12
3. Test with Razorpay + Stripe test credentials
4. Go live on kaalvakra.com
