'use client'
import Link from 'next/link'
import type { BlogPost } from '@/lib/types'
import { useLanguage } from '@/lib/LanguageContext'

interface Props {
  post: BlogPost
  featured?: boolean
}

export default function BlogCard({ post, featured = false }: Props) {
  const { lang } = useLanguage()
  const title = lang === 'en' ? post.title_en : (post.title_hi || post.title_en)
  const excerpt = lang === 'en' ? post.excerpt_en : (post.excerpt_hi || post.excerpt_en)
  const date = post.published_at
    ? new Date(post.published_at).toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', { day: '2-digit', month: 'short', year: 'numeric' })
    : ''

  return (
    <Link
      href={`/blogs/${post.slug}`}
      data-testid={`blog-card-${post.slug}`}
      style={{ textDecoration: 'none', display: 'block' }}
    >
      <article
        style={{
          background: 'rgba(6,4,14,0.75)',
          border: '1px solid rgba(201,168,76,0.12)',
          padding: featured ? '2.5rem' : '1.5rem',
          height: '100%',
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden',
        }}
        onMouseEnter={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.35)'
          ;(e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)'
        }}
        onMouseLeave={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.12)'
          ;(e.currentTarget as HTMLElement).style.transform = 'translateY(0)'
        }}
      >
        {/* Category */}
        {post.category && (
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.62rem', letterSpacing: '0.2em', color: '#8b1a1a', display: 'block', marginBottom: '0.75rem' }}>
            {post.category.toUpperCase()}
          </span>
        )}

        {/* Title */}
        <h3 style={{
          fontFamily: 'Cinzel, serif', fontSize: featured ? '1.35rem' : '0.95rem',
          color: '#f0ece4', lineHeight: 1.35, marginBottom: '0.75rem',
          letterSpacing: '0.04em',
        }}>{title}</h3>

        {/* Excerpt */}
        {excerpt && (
          <p style={{ fontFamily: '"IM Fell English", serif', fontSize: '0.88rem', color: '#d4c9b0', lineHeight: 1.65, marginBottom: '1.25rem' }}>
            {excerpt}
          </p>
        )}

        {/* Meta */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <span style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.12em', color: '#7a5a18' }}>{date}</span>
          <span style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.12em', color: '#555' }}>·</span>
          <span style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.12em', color: '#7a5a18' }}>{post.read_time_mins} {lang === 'en' ? 'MIN READ' : 'मिनट पढ़ें'}</span>
        </div>

        {/* Corner accent */}
        <div style={{
          position: 'absolute', bottom: 0, right: 0,
          width: '40px', height: '40px',
          borderTop: '1px solid rgba(201,168,76,0.15)',
          borderLeft: '1px solid rgba(201,168,76,0.15)',
          transform: 'translate(50%,50%) rotate(45deg)',
        }} />
      </article>
    </Link>
  )
}
