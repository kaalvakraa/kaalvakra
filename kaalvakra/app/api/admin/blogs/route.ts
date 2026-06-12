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
  const { data } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
  return NextResponse.json(data || [])
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const body = await req.json()
  const supabase = createServerClient()
  const { data, error } = await supabase.from('blog_posts').insert({
    slug: body.slug,
    title_en: body.title_en,
    title_hi: body.title_hi || null,
    excerpt_en: body.excerpt_en || null,
    excerpt_hi: body.excerpt_hi || null,
    body_en: body.body_en,
    body_hi: body.body_hi || null,
    category: body.category || null,
    read_time_mins: body.read_time_mins || 5,
    is_published: body.is_published || false,
    published_at: body.published_at || null,
  }).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
