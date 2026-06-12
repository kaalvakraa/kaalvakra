import { Resend } from 'resend'
import type { Booking, Service, KVUser } from './types'

const resend = new Resend(process.env.RESEND_API_KEY)
const FROM = 'KaalVakra <bookings@kaalvakra.com>'
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || ''

export async function sendBookingConfirmation(
  booking: Partial<Booking>,
  service: Service,
  user: KVUser
) {
  const slotMap: Record<string, string> = {
    '10-12': '10:00 AM – 12:00 PM IST',
    '12-14': '12:00 PM – 2:00 PM IST',
    '14-16': '2:00 PM – 4:00 PM IST',
    '16-18': '4:00 PM – 6:00 PM IST',
    '18-20': '6:00 PM – 8:00 PM IST',
  }

  const slotLabel = booking.preferred_slot ? slotMap[booking.preferred_slot] || booking.preferred_slot : ''

  const html = `
  <div style="background:#06040e;color:#f0ece4;font-family:Georgia,serif;max-width:600px;margin:0 auto;padding:40px 30px;">
    <h1 style="color:#c9a84c;font-size:22px;letter-spacing:2px;margin-bottom:4px;">KAALVAKRA</h1>
    <p style="color:#8b1a1a;font-size:11px;letter-spacing:3px;margin-bottom:30px;">WHERE TIME MEETS FATE</p>

    <h2 style="color:#f0ece4;font-size:18px;margin-bottom:20px;">Your Session is Confirmed</h2>

    <table style="width:100%;border-collapse:collapse;margin-bottom:30px;">
      <tr><td style="padding:8px 0;color:#d4c9b0;border-bottom:1px solid rgba(201,168,76,0.1);">Service</td><td style="padding:8px 0;color:#c9a84c;border-bottom:1px solid rgba(201,168,76,0.1);">${service.name_en}</td></tr>
      <tr><td style="padding:8px 0;color:#d4c9b0;border-bottom:1px solid rgba(201,168,76,0.1);">Date</td><td style="padding:8px 0;color:#f0ece4;border-bottom:1px solid rgba(201,168,76,0.1);">${booking.preferred_date}</td></tr>
      <tr><td style="padding:8px 0;color:#d4c9b0;border-bottom:1px solid rgba(201,168,76,0.1);">Time Slot</td><td style="padding:8px 0;color:#f0ece4;border-bottom:1px solid rgba(201,168,76,0.1);">${slotLabel}</td></tr>
      <tr><td style="padding:8px 0;color:#d4c9b0;">Duration</td><td style="padding:8px 0;color:#f0ece4;">${service.duration_mins} minutes</td></tr>
    </table>

    <div style="background:rgba(201,168,76,0.05);border:1px solid rgba(201,168,76,0.2);padding:20px;margin-bottom:30px;">
      <p style="color:#c9a84c;font-size:13px;margin-bottom:10px;">Prepare for your session:</p>
      <ul style="color:#d4c9b0;font-size:13px;line-height:1.8;padding-left:16px;">
        <li>Confirm your exact birth time and place of birth</li>
        <li>Write down your specific questions or concerns</li>
        <li>Find a quiet space for the video call</li>
        <li>Session link will be sent 1 hour before your appointment</li>
      </ul>
    </div>

    <p style="color:#8b8b8b;font-size:11px;">To cancel or reschedule, contact us at least 48 hours before your session. Full refund guaranteed.</p>
    <p style="color:#8b8b8b;font-size:11px;margin-top:8px;">Contact: kaalvakra@gmail.com</p>

    <hr style="border:none;border-top:1px solid rgba(201,168,76,0.15);margin:30px 0;">
    <p style="color:#555;font-size:10px;">© 2025 KaalVakra · Readings are for guidance and spiritual exploration only.</p>
  </div>`

  await resend.emails.send({
    from: FROM,
    to: user.email,
    subject: `Your KaalVakra Session is Confirmed — ${service.name_en}`,
    html,
  })
}

export async function sendAdminBookingAlert(
  booking: Partial<Booking>,
  service: Service,
  user: KVUser
) {
  if (!ADMIN_EMAIL) return

  const html = `
  <div style="background:#0a0a0a;color:#f0ece4;font-family:monospace;padding:30px;max-width:600px;">
    <h2 style="color:#c9a84c;">New Booking Alert</h2>
    <p><strong>Service:</strong> ${service.name_en}</p>
    <p><strong>User:</strong> ${user.name} (${user.email})</p>
    <p><strong>Date:</strong> ${booking.preferred_date} · ${booking.preferred_slot}</p>
    <p><strong>Payment:</strong> ${booking.payment_method?.toUpperCase()} · ${booking.currency} ${(booking.amount_paid || 0) / 100}</p>
    <hr style="border-color:#333;margin:20px 0;">
    <h3 style="color:#c9a84c;">Birth Details</h3>
    <p><strong>Phone:</strong> ${booking.special_questions ? 'See form' : 'N/A'}</p>
    <p><strong>Special Questions:</strong> ${booking.special_questions || 'None'}</p>
    <hr style="border-color:#333;margin:20px 0;">
    <p><a href="${process.env.NEXTAUTH_URL}/admin" style="color:#3b6cf7;">View in Admin Dashboard →</a></p>
  </div>`

  await resend.emails.send({
    from: FROM,
    to: ADMIN_EMAIL,
    subject: `New Booking — ${service.name_en} — ${user.name}`,
    html,
  })
}
