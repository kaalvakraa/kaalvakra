import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createServerClient } from '@/lib/supabase'
import { verifyRazorpaySignature } from '@/lib/razorpay'
import { sendBookingConfirmation, sendAdminBookingAlert } from '@/lib/email'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, bookingId } = await req.json()

  if (!verifyRazorpaySignature(razorpay_order_id, razorpay_payment_id, razorpay_signature)) {
    return NextResponse.json({ error: 'Payment signature verification failed' }, { status: 400 })
  }

  const supabase = createServerClient()
  const { data: booking, error } = await supabase
    .from('bookings')
    .update({ payment_status: 'paid', status: 'paid', payment_id: razorpay_payment_id })
    .eq('id', bookingId)
    .select('*, service:services(*), user:users(*)')
    .single()

  if (error) return NextResponse.json({ error: 'Booking update failed' }, { status: 500 })

  if (booking?.user && booking?.service) {
    try {
      await sendBookingConfirmation(booking, booking.service, booking.user)
      await sendAdminBookingAlert(booking, booking.service, booking.user)
    } catch (_) {}
  }

  return NextResponse.json({ success: true })
}
