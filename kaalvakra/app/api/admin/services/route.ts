import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createServerClient } from '@/lib/supabase'

function isAdmin(email: string | null | undefined) {
  return email && email === process.env.ADMIN_EMAIL
}

export async function GET() {
  const session = await auth()
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const supabase = createServerClient()
  const { data } = await supabase.from('services').select('*').order('created_at')
  return NextResponse.json(data || [])
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const body = await req.json()
  const supabase = createServerClient()
  const { data, error } = await supabase.from('services').insert({
    slug: body.slug,
    name_en: body.name_en,
    name_hi: body.name_hi || '',
    description_en: body.description_en || '',
    description_hi: body.description_hi || '',
    price_inr: body.price_inr,
    price_usd: body.price_usd,
    duration_mins: body.duration_mins,
    is_active: body.is_active !== false,
    stripe_price_id: body.stripe_price_id || null,
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
