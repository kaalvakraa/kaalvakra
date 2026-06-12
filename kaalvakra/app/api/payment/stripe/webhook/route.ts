import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { createServerClient } from '@/lib/supabase'
import { sendBookingConfirmation, sendAdminBookingAlert } from '@/lib/email'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const sig = req.headers.get('stripe-signature') || ''

  let event
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (e: unknown) {
    return NextResponse.json({ error: `Webhook Error: ${e instanceof Error ? e.message : 'unknown'}` }, { status: 400 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object
    const bookingId = session.metadata?.bookingId || session.client_reference_id

    if (bookingId) {
      const supabase = createServerClient()
      const { data: booking } = await supabase
        .from('bookings')
        .update({
          payment_status: 'paid',
          status: 'paid',
          payment_id: session.payment_intent as string,
        })
        .eq('id', bookingId)
        .select('*, service:services(*), user:users(*)')
        .single()

      if (booking?.user && booking?.service) {
        try {
          await sendBookingConfirmation(booking, booking.service, booking.user)
          await sendAdminBookingAlert(booking, booking.service, booking.user)
        } catch (_) {}
      }
    }
  }

  return NextResponse.json({ received: true })
}
