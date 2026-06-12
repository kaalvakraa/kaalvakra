import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { z } from 'zod'
import { createServerClient } from '@/lib/supabase'
import { rateLimit } from '@/lib/rateLimit'
import { sendBookingConfirmation, sendAdminBookingAlert } from '@/lib/email'

const bookingSchema = z.object({
  serviceId: z.string().uuid(),
  fullName: z.string().min(2).max(100),
  phone: z.string().regex(/^\+?[0-9]{7,15}$/),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  tob: z.string().optional(),
  pob: z.string().min(2).max(200),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  preferredSlot: z.enum(['10-12', '12-14', '14-16', '16-18', '18-20']),
  partnerName: z.string().max(100).optional(),
  partnerDob: z.string().optional(),
  partnerTob: z.string().optional(),
  partnerPob: z.string().max(200).optional(),
  specialQuestions: z.string().max(1000).optional(),
  paymentMethod: z.enum(['razorpay', 'stripe']),
  currency: z.enum(['INR', 'USD']),
  razorpayOrderId: z.string().optional(),
})

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'
  if (!(await rateLimit(`bookings:${ip}`, 10, 60 * 60 * 1000))) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const session = await auth()
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const body = await req.json()
  const parsed = bookingSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid data', details: parsed.error.flatten() }, { status: 400 })
  }

  const data = parsed.data
  const supabase = createServerClient()

  // Get user ID
  const { data: user } = await supabase.from('users').select('id, name, email, phone, date_of_birth, time_of_birth, place_of_birth').eq('email', session.user.email).single()
  if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

  // Get service
  const { data: service } = await supabase.from('services').select('*').eq('id', data.serviceId).eq('is_active', true).single()
  if (!service) return NextResponse.json({ error: 'Service not found' }, { status: 404 })

  // Update user profile with booking details
  await supabase.from('users').update({
    phone: data.phone,
    date_of_birth: data.dob,
    time_of_birth: data.tob || null,
    place_of_birth: data.pob,
    name: data.fullName,
  }).eq('id', user.id)

  // Create booking
  const { data: booking, error } = await supabase.from('bookings').insert({
    user_id: user.id,
    service_id: data.serviceId,
    status: 'pending',
    session_format: 'video_call',
    preferred_date: data.preferredDate,
    preferred_slot: data.preferredSlot,
    partner_name: data.partnerName || null,
    partner_dob: data.partnerDob || null,
    partner_tob: data.partnerTob || null,
    partner_pob: data.partnerPob || null,
    special_questions: data.specialQuestions || null,
    payment_method: data.paymentMethod,
    payment_status: 'unpaid',
    currency: data.currency,
    amount_paid: data.currency === 'INR' ? service.price_inr : service.price_usd,
    razorpay_order_id: data.razorpayOrderId || null,
  }).select().single()

  if (error) return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })

  return NextResponse.json({ id: booking.id, service })
}

// GET — user's own bookings
export async function GET(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const supabase = createServerClient()
  const { data: user } = await supabase.from('users').select('id').eq('email', session.user.email).single()
  if (!user) return NextResponse.json([])

  const { data } = await supabase
    .from('bookings')
    .select('*, service:services(*)')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return NextResponse.json(data || [])
}