import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createServerClient } from '@/lib/supabase'

function isAdmin(email: string | null | undefined) {
  return email && email === process.env.ADMIN_EMAIL
}

export async function GET(req: NextRequest) {
  const session = await auth()
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status')

  const supabase = createServerClient()
  let query = supabase.from('bookings').select('*, service:services(*), user:users(*)').order('created_at', { ascending: false })
  if (status && status !== 'all') query = query.eq('status', status)

  const { data } = await query
  return NextResponse.json(data || [])
}
