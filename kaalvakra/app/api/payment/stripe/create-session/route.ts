import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createServerClient } from '@/lib/supabase'
import { stripe } from '@/lib/stripe'
import { rateLimit } from '@/lib/rateLimit'

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'unknown'
  if (!(await rateLimit(`stripe:${ip}`, 20, 60 * 60 * 1000))) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
  }

  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { serviceId, bookingId } = await req.json()

  // ALWAYS fetch from server
  const supabase = createServerClient()
  const { data: service } = await supabase.from('services').select('*').eq('id', serviceId).eq('is_active', true).single()
  if (!service) return NextResponse.json({ error: 'Service not found' }, { status: 404 })

  const baseUrl = process.env.NEXTAUTH_URL || 'https://kaalvakra.com'

  // Use stripe_price_id if configured, otherwise create on-the-fly
  let lineItems
  if (service.stripe_price_id) {
    lineItems = [{ price: service.stripe_price_id, quantity: 1 }]
  } else {
    lineItems = [{
      price_data: {
        currency: 'usd',
        unit_amount: service.price_usd,
        product_data: {
          name: service.name_en,
          description: service.description_en || undefined,
        },
      },
      quantity: 1,
    }]
  }

  const stripeSession = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: lineItems,
    success_url: `${baseUrl}/dashboard?booking=success`,
    cancel_url: `${baseUrl}/book`,
    client_reference_id: bookingId,
    customer_email: session.user.email,
    metadata: { bookingId, serviceId },
  })

  return NextResponse.json({ sessionUrl: stripeSession.url })
}