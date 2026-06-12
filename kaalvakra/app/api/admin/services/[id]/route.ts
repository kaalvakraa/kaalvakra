import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { createServerClient } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'

function isAdmin(email: string | null | undefined) {
  return email && email === process.env.ADMIN_EMAIL
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth()
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const body = await req.json()
  const supabase = createServerClient()
  const { data, error } = await supabase.from('services').update({
    slug: body.slug,
    name_en: body.name_en,
    name_hi: body.name_hi,
    description_en: body.description_en,
    description_hi: body.description_hi,
    price_inr: body.price_inr,
    price_usd: body.price_usd,
    duration_mins: body.duration_mins,
    is_active: body.is_active,
    stripe_price_id: body.stripe_price_id || null,
  }).eq('id', params.id).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  try {
    revalidatePath('/')
    revalidatePath('/book')
  } catch (_) {}

  return NextResponse.json(data)
}
