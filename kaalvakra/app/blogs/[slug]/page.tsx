import { notFound } from 'next/navigation'
import { createServerClient } from '@/lib/supabase'
import type { BlogPost } from '@/lib/types'
import BlogPostContent from '@/components/BlogPostContent'
import Footer from '@/components/Footer'

export const revalidate = 3600

export async function generateStaticParams() {
  try {
    const supabase = createServerClient()
    const { data } = await supabase.from('blog_posts').select('slug').eq('is_published', true)
    return data?.map(p => ({ slug: p.slug })) || []
  } catch {
    return []
  }
}

async function getPost(slug: string): Promise<BlogPost | null> {
  const supabase = createServerClient()
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single()
  return data
}

async function getRelated(category: string | undefined, excludeId: string): Promise<BlogPost[]> {
  if (!category) return []
  const supabase = createServerClient()
  const { data } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('category', category)
    .eq('is_published', true)
    .neq('id', excludeId)
    .limit(3)
  return data || []
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  const related = await getRelated(post.category, post.id)

  return (
    <main style={{ background: '#06040e', color: '#f0ece4', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <BlogPostContent post={post} related={related} />
      <Footer />
    </main>
  )
}
