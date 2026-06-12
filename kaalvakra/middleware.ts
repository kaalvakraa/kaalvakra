import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  const res = NextResponse.next()

  // ─── Security Headers (all responses) ────────────────────────────────────
  res.headers.set('X-Frame-Options', 'DENY')
  res.headers.set('X-Content-Type-Options', 'nosniff')
  res.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()')
  res.headers.set(
    'Content-Security-Policy',
    [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://checkout.razorpay.com https://js.stripe.com https://cdnjs.cloudflare.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "font-src 'self' https://fonts.gstatic.com",
      "img-src 'self' data: https://*.googleusercontent.com",
      "frame-src https://checkout.razorpay.com https://js.stripe.com",
      "connect-src 'self' https://*.supabase.co https://api.razorpay.com https://lumberjack.razorpay.com https://api.stripe.com https://checkout.razorpay.com",
      "media-src 'self'",
    ].join('; ')
  )
  res.headers.set('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload')

  // ─── Admin IP + Auth Protection ────────────────────────────────────────────
  if (pathname.startsWith('/admin')) {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      ''

    const allowedIp = process.env.ADMIN_ALLOWED_IP
    // Skip IP check in development
    if (allowedIp && process.env.NODE_ENV === 'production' && ip !== allowedIp) {
      return new NextResponse('Forbidden', { status: 403 })
    }

    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET })
    if (!token || token.email !== process.env.ADMIN_EMAIL) {
      return NextResponse.redirect(new URL('/auth/signin', req.url))
    }
  }

  return res
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|videos|images|.*\\.png$|.*\\.jpg$|.*\\.svg$).*)',
  ],
}
