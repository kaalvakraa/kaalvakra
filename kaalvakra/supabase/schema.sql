-- ============================================================
-- KaalVakra Database Schema
-- Run this in Supabase SQL Editor (Dashboard > SQL Editor)
-- ============================================================

-- ──────────────────────────────────────────────────────────────
-- 1. USERS
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email            TEXT UNIQUE NOT NULL,
  name             TEXT,
  image            TEXT,
  phone            TEXT,
  date_of_birth    DATE,
  time_of_birth    TIME,
  place_of_birth   TEXT,
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- ──────────────────────────────────────────────────────────────
-- 2. SERVICES
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS services (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             TEXT UNIQUE NOT NULL,
  name_en          TEXT NOT NULL,
  name_hi          TEXT NOT NULL DEFAULT '',
  description_en   TEXT DEFAULT '',
  description_hi   TEXT DEFAULT '',
  price_inr        INTEGER NOT NULL,     -- in paise (e.g. 350000 = ₹3500)
  price_usd        INTEGER NOT NULL,     -- in cents (e.g. 4200 = $42)
  duration_mins    INTEGER NOT NULL DEFAULT 60,
  is_active        BOOLEAN DEFAULT true,
  stripe_price_id  TEXT,
  razorpay_plan_id TEXT,
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- ──────────────────────────────────────────────────────────────
-- 3. BOOKINGS
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS bookings (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID REFERENCES users(id) ON DELETE CASCADE,
  service_id       UUID REFERENCES services(id) ON DELETE SET NULL,
  status           TEXT DEFAULT 'pending',       -- pending | paid | confirmed | completed | cancelled
  session_format   TEXT DEFAULT 'video_call',
  preferred_date   DATE,
  preferred_slot   TEXT,                          -- 10-12 | 12-14 | 14-16 | 16-18 | 18-20
  partner_name     TEXT,
  partner_dob      DATE,
  partner_tob      TIME,
  partner_pob      TEXT,
  special_questions TEXT,
  payment_method   TEXT,                          -- razorpay | stripe
  payment_id       TEXT,
  razorpay_order_id TEXT,                         -- set at order creation; used by webhook lookup
  stripe_session_id TEXT,                         -- set at Stripe session creation; used by webhook lookup
  payment_status   TEXT DEFAULT 'unpaid',         -- unpaid | paid
  amount_paid      INTEGER,
  currency         TEXT DEFAULT 'INR',
  notes            TEXT,
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- ──────────────────────────────────────────────────────────────
-- 4. BLOG POSTS
-- ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blog_posts (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             TEXT UNIQUE NOT NULL,
  title_en         TEXT NOT NULL,
  title_hi         TEXT,
  excerpt_en       TEXT,
  excerpt_hi       TEXT,
  body_en          TEXT NOT NULL DEFAULT '',
  body_hi          TEXT,
  category         TEXT,                         -- Astrology | Marriage | Vastu | Past Life | Numerology | Cosmic
  read_time_mins   INTEGER DEFAULT 5,
  is_published     BOOLEAN DEFAULT false,
  published_at     TIMESTAMPTZ,
  created_at       TIMESTAMPTZ DEFAULT now()
);

-- ──────────────────────────────────────────────────────────────
-- 5. ROW LEVEL SECURITY
-- ──────────────────────────────────────────────────────────────
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;

-- Idempotent: add columns to bookings if missing (for schemas created before the
-- razorpay_order_id / stripe_session_id fields were added)
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS razorpay_order_id TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS stripe_session_id TEXT;
CREATE INDEX IF NOT EXISTS idx_bookings_razorpay_order_id ON bookings (razorpay_order_id);
CREATE INDEX IF NOT EXISTS idx_bookings_stripe_session_id ON bookings (stripe_session_id);

-- Services: public read (active only)
CREATE POLICY "Public read active services"
  ON services FOR SELECT
  USING (is_active = true);

-- Blog posts: public read (published only)
CREATE POLICY "Public read published blogs"
  ON blog_posts FOR SELECT
  USING (is_published = true);

-- Users: service role bypasses RLS (our backend uses service role key)
-- No public policies needed since we only access via service role

-- ──────────────────────────────────────────────────────────────
-- 6. SEED: DEFAULT SERVICES
-- ──────────────────────────────────────────────────────────────
INSERT INTO services (slug, name_en, name_hi, description_en, description_hi, price_inr, price_usd, duration_mins)
VALUES
  (
    'full-horoscope-reading',
    'Full Horoscope Reading',
    'पूर्ण जन्म कुंडली',
    'A comprehensive analysis of your birth chart covering all 12 houses, planetary positions, dashas, and life path predictions.',
    'आपकी जन्म कुंडली का विस्तृत विश्लेषण — सभी 12 भाव, ग्रह, दशाएं और जीवन पथ।',
    350000, 4200, 90
  ),
  (
    'marriage-compatibility',
    'Marriage Compatibility',
    'विवाह मेलापक',
    'Deep Kundli Milan analysis using Ashtakoot system, Mangal dosha, Navamsa chart, and compatibility across 36 gunas.',
    'अष्टकूट पद्धति, मंगल दोष, नवांश कुंडली और 36 गुणों के आधार पर विस्तृत कुंडली मिलान।',
    280000, 3500, 75
  ),
  (
    'vastu-consultation',
    'Vastu Shastra Consultation',
    'वास्तु शास्त्र',
    'Detailed Vastu analysis for home or office. Identify energy blockages and receive actionable remedies for prosperity and peace.',
    'घर या कार्यालय के लिए विस्तृत वास्तु विश्लेषण। ऊर्जा अवरोधों की पहचान और उपाय।',
    250000, 3000, 60
  ),
  (
    'past-life-reading',
    'Past Life Reading',
    'पूर्व जन्म',
    'Explore your karmic debts, past life influences on current patterns, and spiritual contracts through the 12th house and nodal axis.',
    'कर्म ऋण, पूर्व जन्म के प्रभाव और आत्मिक अनुबंधों का 12वें भाव और राशि अक्ष के माध्यम से अन्वेषण।',
    220000, 2800, 60
  ),
  (
    'numerology-reading',
    'Numerology Reading',
    'अंक ज्योतिष',
    'Comprehensive numerology analysis covering Life Path, Expression, Soul Urge, and Destiny numbers with a personalised year forecast.',
    'जीवन पथ, अभिव्यक्ति, आत्मा की इच्छा और भाग्य अंकों के साथ व्यक्तिगत वार्षिक भविष्यवाणी।',
    150000, 1800, 45
  ),
  (
    'career-finance-reading',
    'Career & Finance Reading',
    'करियर और वित्त',
    'Targeted analysis of your 2nd, 6th, 10th, and 11th houses to uncover the best career paths, wealth timing, and financial remedies.',
    'करियर, धन और वित्त के लिए दूसरे, छठे, दसवें और ग्यारहवें भाव का विशेष विश्लेषण।',
    200000, 2500, 60
  )
ON CONFLICT (slug) DO NOTHING;

-- ──────────────────────────────────────────────────────────────
-- 7. SEED: SAMPLE BLOG POSTS
-- ──────────────────────────────────────────────────────────────
INSERT INTO blog_posts (slug, title_en, title_hi, excerpt_en, excerpt_hi, body_en, category, read_time_mins, is_published, published_at)
VALUES
  (
    'what-is-jyotish',
    'What is Jyotish? The Eye of the Vedas',
    'ज्योतिष क्या है? वेदों की आँख',
    'Jyotish — the science of light — is the oldest living astrological tradition. Born from the Vedas, it maps the cosmos onto the human experience.',
    'ज्योतिष — प्रकाश का विज्ञान — जीवित ज्योतिषीय परंपराओं में सबसे प्राचीन है।',
    '<p>Jyotish (ज्योतिष), often called Vedic Astrology, literally translates to the "Science of Light." It is one of the six Vedangas — the limbs of the Vedas — and has been practiced for over 5,000 years as a sacred tool for understanding the soul''s journey.</p><p>Unlike Western astrology, Jyotish is based on the sidereal zodiac, tracking the actual positions of planets against the fixed stars. The sky you see is the sky Jyotish uses.</p><p>At its core, Jyotish reads the cosmic imprint at the moment of birth — a map of karma, potential, and dharma. It does not predict fate with iron certainty; rather, it illuminates patterns so the seeker can navigate with wisdom.</p><p>The birth chart (Kundli) consists of 12 houses, 9 planets (including the lunar nodes Rahu and Ketu), and 12 signs. Each combination tells a unique story of the soul''s current chapter.</p>',
    'Astrology',
    6,
    true,
    now()
  ),
  (
    'rahu-ketu-cosmic-axis',
    'Rahu & Ketu: The Cosmic Axis of Karma',
    'राहु और केतु: कर्म की ब्रह्मांडीय धुरी',
    'The lunar nodes — Rahu and Ketu — are the shadow planets that reveal the deepest karmic patterns woven into your soul''s trajectory.',
    'राहु और केतु — चंद्र पिंड — आपकी आत्मा की यात्रा में गहरे कर्म पैटर्न प्रकट करते हैं।',
    '<p>In Vedic astrology, Rahu (North Node) and Ketu (South Node) are not physical planets but mathematically calculated points where the Moon''s orbit intersects the ecliptic. They are called Chhaya Grahas — shadow planets — for they operate through the realm of illusion and spiritual depth.</p><p>Rahu represents our soul''s insatiable hunger — the experience we have not yet mastered, the direction our karma pushes us toward. Ketu represents mastery already attained in past lives — gifts carried forward, and things we must release.</p><p>Together, they form the karmic axis. Where Rahu sits in your chart, obsession and ambition reside. Where Ketu sits, detachment and ancient wisdom live. Understanding this axis is essential for anyone seeking to understand their deeper life purpose.</p>',
    'Astrology',
    7,
    true,
    now()
  ),
  (
    'vastu-five-elements',
    'Vastu & the Five Elements',
    'वास्तु और पञ्च तत्त्व',
    'Every space breathes. Vastu Shastra teaches us how to align our living environments with the five cosmic elements for harmony and abundance.',
    'हर स्थान सांस लेता है। वास्तु शास्त्र हमें पाँच तत्वों के साथ संरेखण सिखाता है।',
    '<p>Vastu Shastra (वास्तु शास्त्र) — the ancient science of sacred architecture — teaches that every structure is alive with energy. The five elements: Earth (Prithvi), Water (Jal), Fire (Agni), Air (Vayu), and Space (Akash) must exist in conscious balance within a space for its inhabitants to thrive.</p><p>The North-East direction is the realm of Water and Isha (the divine). Keeping it clean and open allows spiritual energy and prosperity to enter the home. The South-East is the domain of Fire — the ideal direction for kitchens and fire-related activities.</p><p>Simple Vastu corrections — repositioning a mirror, clearing clutter from the North-East, placing the stove in the right direction — can create measurable shifts in the energy of a space and the wellbeing of those who inhabit it.</p>',
    'Vastu',
    5,
    true,
    now()
  )
ON CONFLICT (slug) DO NOTHING;
