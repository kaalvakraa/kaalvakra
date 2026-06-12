import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createServerClient } from '@/lib/supabase'
import { getRazorpay } from '@/lib/razorpay'
import { rateLimit } from '@/lib/rateLimit'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'
  if (!(await rateLimit(`razorpay:${ip}`, 20, 60 * 60 * 1000))) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { serviceId } = await req.json()
  if (!serviceId) return NextResponse.json({ error: 'serviceId required' }, { status: 400 })

  // ALWAYS fetch price from server — never trust client
  const supabase = createServerClient()
  const { data: service } = await supabase.from('services').select('price_inr, name_en').eq('id', serviceId).eq('is_active', true).single()
  if (!service) return NextResponse.json({ error: 'Service not found' }, { status: 404 })

  const razorpay = getRazorpay()
  const order = await razorpay.orders.create({
    amount: service.price_inr,
    currency: 'INR',
    receipt: `kv_${Date.now()}`,
    notes: { service: service.name_en },
  })

  return NextResponse.json({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  })
}