import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@/lib/supabase'
import { verifyRazorpayWebhook } from '@/lib/razorpay'
import { sendBookingConfirmation, sendAdminBookingAlert } from '@/lib/email'

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get('x-razorpay-signature') || ''

  if (!verifyRazorpayWebhook(body, signature)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 })
  }

  const event = JSON.parse(body)
  if (event.event !== 'payment.captured') return NextResponse.json({ ok: true })

  const payment = event.payload.payment.entity
  const orderId = payment.order_id
  const paymentId = payment.id

  const supabase = createServerClient()
  const { data: booking } = await supabase
    .from('bookings')
    .update({ payment_status: 'paid', status: 'paid', payment_id: paymentId })
    .eq('razorpay_order_id', orderId)
    .select('*, service:services(*), user:users(*)')
    .single()

  if (booking?.user && booking?.service) {
    try {
      await sendBookingConfirmation(booking, booking.service, booking.user)
      await sendAdminBookingAlert(booking, booking.service, booking.user)
    } catch (_) {}
  }

  return NextResponse.json({ ok: true })
}
