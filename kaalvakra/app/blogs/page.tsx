import { createServerClient } from '@/lib/supabase'
import type { BlogPost } from '@/lib/types'
import Footer from '@/components/Footer'
import BlogsClient from './BlogsClient'
import BlogsHero from './BlogsHero'

export const revalidate = 1800

const CATEGORIES = ['All', 'Astrology', 'Marriage', 'Vastu', 'Past Life', 'Numerology', 'Cosmic']

async function getPosts(): Promise<BlogPost[]> {
  try {
    const supabase = createServerClient()
    const { data } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('is_published', true)
      .order('published_at', { ascending: false })
    return data || []
  } catch {
    return []
  }
}

export default async function BlogsPage() {
  const posts = await getPosts()
  const featured = posts[0]
  const sidebar = posts.slice(1, 5)
  const grid = posts.slice(5)

  return (
    <main style={{ background: '#06040e', color: '#f0ece4', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <BlogsHero />

      {/* Category filter (client-side hydration) */}
      <BlogsClient posts={posts} categories={CATEGORIES} featured={featured} sidebar={sidebar} grid={grid} />

      <Footer />
    </main>
  )
}
