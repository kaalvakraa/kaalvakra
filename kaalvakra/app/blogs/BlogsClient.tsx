'use client'
import { useState } from 'react'
import type { BlogPost } from '@/lib/types'
import BlogCard from '@/components/BlogCard'
import { useLanguage } from '@/lib/LanguageContext'

interface Props {
  posts: BlogPost[]
  categories: string[]
  featured?: BlogPost
  sidebar: BlogPost[]
  grid: BlogPost[]
}

export default function BlogsClient({ posts, categories, featured, sidebar, grid }: Props) {
  const { lang } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All' ? posts : posts.filter(p => p.category === activeCategory)
  const filtFeatured = filtered[0]
  const filtSidebar = filtered.slice(1, 5)
  const filtGrid = filtered.slice(5)

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 2rem' }}>
      {/* Category filter */}
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
        {categories.map(cat => (
          <button
            key={cat}
            data-testid={`filter-${cat.toLowerCase()}`}
            onClick={() => setActiveCategory(cat)}
            style={{
              fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.15em',
              padding: '0.45rem 1.1rem', cursor: 'pointer',
              border: '1px solid rgba(201,168,76,0.2)',
              background: activeCategory === cat ? 'rgba(201,168,76,0.12)' : 'transparent',
              color: activeCategory === cat ? '#c9a84c' : '#d4c9b0',
              transition: 'all 0.3s',
            }}
          >{cat.toUpperCase()}</button>
        ))}
      </div>

      {/* Featured + sidebar */}
      {filtFeatured && (
        <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
          <BlogCard post={filtFeatured} featured />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {filtSidebar.map(p => <BlogCard key={p.id} post={p} />)}
          </div>
        </div>
      )}

      {/* Grid */}
      {filtGrid.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem', marginTop: '1.5rem' }}>
          {filtGrid.map(p => <BlogCard key={p.id} post={p} />)}
        </div>
      )}

      {filtered.length === 0 && (
        <div style={{ textAlign: 'center', padding: '5rem 0' }}>
          <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', color: '#7a5a18', fontSize: '1.1rem' }}>
            {lang === 'en' ? 'No writings found in this category yet.' : 'इस श्रेणी में अभी कोई लेख नहीं मिला।'}
          </p>
        </div>
      )}
    </div>
  )
}
