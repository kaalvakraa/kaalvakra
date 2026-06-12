# KaalVakra — Step-by-Step Deployment Guide

> Complete walkthrough from zero to live production deployment on Vercel + Cloudflare.

---

## OVERVIEW

```
Your Domain (kaalvakra.com)
  ↓  DNS proxied via Cloudflare
  ↓
Vercel (Next.js app — frontend + API routes)
  ↓
Supabase (PostgreSQL DB)
  ↓
Razorpay / Stripe  (payments)
  ↓
Resend (transactional email)
```

Estimated setup time: **60–90 minutes** (assuming accounts exist).

---

## STEP 1 — Create Accounts

Before writing any code, ensure you have accounts at:

| Service | URL | What You Need |
|---|---|---|
| Supabase | https://supabase.com | Project URL + keys |
| Google Cloud | https://console.cloud.google.com | OAuth 2.0 credentials |
| Razorpay | https://razorpay.com | API keys + webhook secret |
| Stripe | https://stripe.com | API keys + webhook secret |
| Resend | https://resend.com | API key + verified domain |
| Vercel | https://vercel.com | Connect GitHub repo |
| Cloudflare | https://cloudflare.com | DNS management |

---

## STEP 2 — Set Up Supabase

### 2.1 Create a New Project
1. Go to [https://supabase.com](https://supabase.com) → New Project
2. Choose a region close to your target audience (e.g., `ap-south-1` for India)
3. Note your **Project URL** and generate the keys

### 2.2 Get Your Keys
Navigate to: **Project Settings → API**
- `NEXT_PUBLIC_SUPABASE_URL` = `https://yourproject.supabase.co`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` = the `anon public` key
- `SUPABASE_SERVICE_ROLE_KEY` = the `service_role` key (keep secret!)

### 2.3 Run the Schema
1. Go to: **SQL Editor** (left sidebar)
2. Click **New Query**
3. Paste the entire contents of `supabase/schema.sql`
4. Click **Run**

This creates:
- `users` table
- `services` table (with 6 default services pre-seeded)
- `bookings` table
- `blog_posts` table (with 3 sample posts)
- Row Level Security policies

### 2.4 Verify Tables
Go to **Table Editor** — you should see all 4 tables with data.

---

## STEP 3 — Google OAuth Setup

### 3.1 Create OAuth Credentials
1. Go to [https://console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project (or use existing)
3. Navigate to: **APIs & Services → Credentials**
4. Click **Create Credentials → OAuth 2.0 Client IDs**
5. Application type: **Web application**
6. Name: `KaalVakra`

### 3.2 Set Authorized Redirect URIs
Add these URLs (adjust for your domain):
```
http://localhost:3000/api/auth/callback/google
https://kaalvakra.com/api/auth/callback/google
https://kaalvakra.vercel.app/api/auth/callback/google
```

### 3.3 Copy Credentials
- `GOOGLE_CLIENT_ID` = your Client ID
- `GOOGLE_CLIENT_SECRET` = your Client Secret

---

## STEP 4 — Razorpay Setup

### 4.1 Get API Keys
1. Log in to [https://razorpay.com](https://razorpay.com)
2. Navigate to: **Settings → API Keys**
3. For testing: use **Test Mode** keys
4. For production: switch to **Live Mode** and complete KYC

Keys needed:
- `NEXT_PUBLIC_RAZORPAY_KEY_ID` = `rzp_live_xxx` (public, safe to expose)
- `RAZORPAY_KEY_ID` = same as above
- `RAZORPAY_KEY_SECRET` = `your_secret` (SERVER ONLY)

### 4.2 Set Up Webhook
1. Go to: **Settings → Webhooks → Add New Webhook**
2. Webhook URL: `https://kaalvakra.com/api/payment/razorpay/webhook`
3. Events to enable: ✅ `payment.captured`
4. Copy the **Webhook Secret** → `RAZORPAY_WEBHOOK_SECRET`

---

## STEP 5 — Stripe Setup

### 5.1 Get API Keys
1. Log in to [https://dashboard.stripe.com](https://dashboard.stripe.com)
2. Navigate to: **Developers → API Keys**
3. Copy:
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = `pk_live_xxx`
   - `STRIPE_SECRET_KEY` = `sk_live_xxx` (SERVER ONLY)

### 5.2 Set Up Webhook
1. Go to: **Developers → Webhooks → Add Endpoint**
2. URL: `https://kaalvakra.com/api/payment/stripe/webhook`
3. Events: ✅ `checkout.session.completed`
4. Copy the **Signing Secret** → `STRIPE_WEBHOOK_SECRET`

### 5.3 (Optional) Create Price IDs
For fixed pricing, create products in Stripe Dashboard and add `stripe_price_id` to each service via the Admin panel.

---

## STEP 6 — Resend Email Setup

### 6.1 Get API Key
1. Sign up at [https://resend.com](https://resend.com)
2. Navigate to: **API Keys → Create API Key**
3. Copy → `RESEND_API_KEY`

### 6.2 Verify Your Domain
1. Go to: **Domains → Add Domain**
2. Add your domain (e.g., `kaalvakra.com`)
3. Add the DNS records Resend provides in Cloudflare
4. Wait for verification (usually 5–30 minutes)

### 6.3 Update Sender Address
In `lib/email.ts`, update the `FROM` constant:
```typescript
const FROM = 'KaalVakra <bookings@kaalvakra.com>'
```

---

## STEP 7 — Sentry Setup (Optional but Recommended)

1. Sign up at [https://sentry.io](https://sentry.io)
2. Create a new project → Next.js
3. Copy the DSN → `NEXT_PUBLIC_SENTRY_DSN`
4. (Optional) Run the Sentry wizard for full Next.js integration:
   ```bash
   npx @sentry/wizard@latest -i nextjs
   ```

---

## STEP 8 — Deploy to Vercel

### 8.1 Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit — KaalVakra"
git remote add origin https://github.com/yourusername/kaalvakra.git
git push -u origin main
```

### 8.2 Import to Vercel
1. Go to [https://vercel.com](https://vercel.com) → New Project
2. Import your GitHub repository
3. Framework: **Next.js** (auto-detected)
4. Click **Deploy** (will fail without env vars — that's fine)

### 8.3 Add Environment Variables
In Vercel: **Settings → Environment Variables**

Add ALL variables from `.env.local.example`:
```env
NEXTAUTH_SECRET=<generate with: openssl rand -base64 32>
NEXTAUTH_URL=https://kaalvakra.com
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
NEXT_PUBLIC_RAZORPAY_KEY_ID=...
RAZORPAY_KEY_ID=...
RAZORPAY_KEY_SECRET=...
RAZORPAY_WEBHOOK_SECRET=...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=...
STRIPE_SECRET_KEY=...
STRIPE_WEBHOOK_SECRET=...
RESEND_API_KEY=...
NEXT_PUBLIC_SENTRY_DSN=...
ADMIN_EMAIL=your@email.com
ADMIN_ALLOWED_IP=your.ip.address
```

> **Generate NEXTAUTH_SECRET:**
> ```bash
> openssl rand -base64 32
> ```

### 8.4 Redeploy
After adding env vars: **Deployments → Redeploy** (most recent deployment).

---

## STEP 9 — Connect Custom Domain

### 9.1 Add Domain in Vercel
1. **Settings → Domains → Add**
2. Enter `kaalvakra.com` (and `www.kaalvakra.com`)
3. Vercel provides DNS records to add

### 9.2 Configure Cloudflare DNS
1. Log in to Cloudflare → select your domain
2. Go to **DNS → Records**
3. Add the records Vercel provided:
   - Type: `A` or `CNAME` as specified
   - **Enable Proxy (orange cloud)** for Cloudflare security

---

## STEP 10 — Cloudflare Security Setup

### 10.1 SSL/TLS
- **SSL/TLS → Overview** → Set to **Full (strict)**

### 10.2 Security Rules
```
Security → WAF:
  ✅ Enable Cloudflare Managed Rules
  ✅ Bot Fight Mode: ON

Speed → Optimization:
  ✅ Auto Minify: JS + CSS + HTML

Caching → Configuration:
  Browser Cache TTL: 4 hours
```

### 10.3 Rate Limiting Rule
**Security → WAF → Rate Limiting Rules → Create:**
```
Name: API Protection
URL: /api/*
Threshold: 100 requests per 1 minute per IP
Action: Block for 10 minutes
```

### 10.4 Admin Page Security
**Rules → Page Rules → Create:**
```
URL: kaalvakra.com/admin*
Setting: Security Level → High
```

---

## STEP 11 — Post-Deployment Checklist

Work through this checklist after deployment:

### Core Functionality
- [ ] Home page loads with video background
- [ ] Three.js cosmos canvas visible
- [ ] Services section displays 6 services
- [ ] Blog preview shows 3 posts
- [ ] Language toggle (EN ↔ हि) works

### Authentication
- [ ] Sign In with Google works
- [ ] User profile page accessible after sign-in
- [ ] Admin login with `ADMIN_EMAIL` works
- [ ] Non-admin cannot access `/admin`

### Booking Flow
- [ ] Service selection works
- [ ] Birth details form validates
- [ ] Razorpay checkout opens (test mode first)
- [ ] Stripe checkout redirects correctly
- [ ] Booking confirmation email received
- [ ] Admin notification email received
- [ ] Dashboard shows booking history

### Admin CMS
- [ ] Booking table loads
- [ ] Status can be updated
- [ ] Blog editor: create, publish, delete
- [ ] Service editor: update prices, toggle active

### Payments (Test Mode)
Use test credentials:
- **Razorpay test card**: `4111 1111 1111 1111` CVV: `111` Expiry: any future date
- **Stripe test card**: `4242 4242 4242 4242` CVV: `123` Expiry: `12/26`

### Security
- [ ] `/admin` returns 403 from wrong IP (production only)
- [ ] CSP headers visible in browser DevTools → Network
- [ ] HTTPS enforced (HTTP redirects to HTTPS)

---

## STEP 12 — Going Live (Production)

1. Switch Razorpay keys from **Test** to **Live** in Vercel env vars
2. Switch Stripe keys from **Test** to **Live**
3. Update webhook URLs to your live domain (if different from Vercel URL)
4. Set `ADMIN_ALLOWED_IP` to your static IP address
5. Redeploy on Vercel

---

## Updating the Site

### Content Updates
- **New blog post**: Admin → Blogs → New Post → Publish
- **Update prices**: Admin → Services → Edit
- **Booking status**: Admin → Bookings → Update

### Code Updates
```bash
git add .
git commit -m "feat: your change description"
git push
```
Vercel auto-deploys on push to `main`.

---

## Common Issues & Solutions

| Issue | Solution |
|---|---|
| Google OAuth redirect_uri mismatch | Add your Vercel URL to Google OAuth allowed redirect URIs |
| Payment webhook signature error | Ensure the webhook secret matches exactly; use raw body in webhook routes |
| Admin IP block in dev | `ADMIN_ALLOWED_IP` is skipped in development mode automatically |
| Supabase RLS blocking reads | The app uses the service role key for all server-side reads — this bypasses RLS |
| Videos not loading | Ensure files are in `/public/videos/` with correct names (hero.mp4, services.mp4, contact.mp4) |
| Fonts not loading | Google Fonts are loaded via @import in globals.css — requires internet access |
| Three.js SSR error | CosmosCanvas uses `dynamic({ ssr: false })` — should not SSR |
| NEXTAUTH_URL mismatch | Must exactly match your production URL including https:// |

---

## Environment Variable Reference

| Variable | Where to Get | Server Only? |
|---|---|---|
| `NEXTAUTH_SECRET` | Generate: `openssl rand -base64 32` | ✅ |
| `NEXTAUTH_URL` | Your domain | ✅ |
| `GOOGLE_CLIENT_ID` | Google Cloud Console | No |
| `GOOGLE_CLIENT_SECRET` | Google Cloud Console | ✅ |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Settings → API | No |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Settings → API | No |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API | ✅ |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID` | Razorpay → Settings → API Keys | No |
| `RAZORPAY_KEY_ID` | Same as above | ✅ |
| `RAZORPAY_KEY_SECRET` | Razorpay → Settings → API Keys | ✅ |
| `RAZORPAY_WEBHOOK_SECRET` | Razorpay → Webhook settings | ✅ |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe → Developers → API Keys | No |
| `STRIPE_SECRET_KEY` | Stripe → Developers → API Keys | ✅ |
| `STRIPE_WEBHOOK_SECRET` | Stripe → Webhooks → Signing secret | ✅ |
| `RESEND_API_KEY` | Resend → API Keys | ✅ |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry → Project → DSN | No |
| `ADMIN_EMAIL` | Your admin Google email | ✅ |
| `ADMIN_ALLOWED_IP` | Your static IP (check: whatismyip.com) | ✅ |

---

*Built with reverence for the ancient science.* 🌌
