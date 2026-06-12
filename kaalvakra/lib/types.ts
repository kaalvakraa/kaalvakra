export type Lang = 'en' | 'hi'

export interface Service {
  id: string
  slug: string
  name_en: string
  name_hi: string
  description_en: string
  description_hi: string
  price_inr: number
  price_usd: number
  duration_mins: number
  is_active: boolean
  stripe_price_id?: string
  razorpay_plan_id?: string
  created_at: string
}

export interface Booking {
  id: string
  user_id: string
  service_id: string
  status: 'pending' | 'paid' | 'confirmed' | 'completed' | 'cancelled'
  session_format: string
  preferred_date: string
  preferred_slot: string
  partner_name?: string
  partner_dob?: string
  partner_tob?: string
  partner_pob?: string
  special_questions?: string
  payment_method?: 'razorpay' | 'stripe'
  payment_id?: string
  payment_status: 'unpaid' | 'paid'
  amount_paid?: number
  currency: string
  notes?: string
  created_at: string
  service?: Service
  user?: KVUser
}

export interface KVUser {
  id: string
  email: string
  name?: string
  image?: string
  phone?: string
  date_of_birth?: string
  time_of_birth?: string
  place_of_birth?: string
  created_at: string
}

export interface BlogPost {
  id: string
  slug: string
  title_en: string
  title_hi?: string
  excerpt_en?: string
  excerpt_hi?: string
  body_en: string
  body_hi?: string
  category?: string
  read_time_mins: number
  is_published: boolean
  published_at?: string
  created_at: string
}

export type BookingStatus = 'pending' | 'paid' | 'confirmed' | 'completed' | 'cancelled'
export type PaymentMethod = 'razorpay' | 'stripe'
export type Currency = 'INR' | 'USD'
