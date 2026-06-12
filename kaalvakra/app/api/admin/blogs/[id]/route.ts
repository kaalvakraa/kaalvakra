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

  const { data, error } = await supabase.from('blog_posts').update({
    slug: body.slug,
    title_en: body.title_en,
    title_hi: body.title_hi || null,
    excerpt_en: body.excerpt_en || null,
    excerpt_hi: body.excerpt_hi || null,
    body_en: body.body_en,
    body_hi: body.body_hi || null,
    category: body.category || null,
    read_time_mins: body.read_time_mins || 5,
    is_published: body.is_published,
    published_at: body.is_published ? (body.published_at || new Date().toISOString()) : null,
  }).eq('id', params.id).select().single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Revalidate blog pages
  try {
    revalidatePath('/blogs')
    if (body.slug) revalidatePath(`/blogs/${body.slug}`)
    revalidatePath('/')
  } catch (_) {}

  return NextResponse.json(data)
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const session = await auth()
  if (!isAdmin(session?.user?.email)) return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

  const supabase = createServerClient()
  await supabase.from('blog_posts').delete().eq('id', params.id)

  try {
    revalidatePath('/blogs')
    revalidatePath('/')
  } catch (_) {}

  return NextResponse.json({ success: true })
}
