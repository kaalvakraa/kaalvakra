'use client'
import DOMPurify from 'isomorphic-dompurify'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'
import type { BlogPost } from '@/lib/types'
import BlogCard from './BlogCard'

interface Props {
  post: BlogPost
  related: BlogPost[]
}

export default function BlogPostContent({ post, related }: Props) {
  const { lang, t } = useLanguage()

  const body = lang === 'en' ? (post.body_en || '') : (post.body_hi || post.body_en || '')
  const excerpt = lang === 'en' ? post.excerpt_en : (post.excerpt_hi || post.excerpt_en)
  const sanitizedBody = DOMPurify.sanitize(body)

  const date = post.published_at
    ? new Date(post.published_at).toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', { day: '2-digit', month: 'long', year: 'numeric' })
    : ''

  const title = lang === 'en' ? post.title_en : (post.title_hi || post.title_en)
  const subtitle = lang === 'en' ? post.title_hi : post.title_en

  return (
    <>
      <article style={{ maxWidth: '760px', margin: '0 auto', padding: '7rem 2rem 5rem' }}>
        {/* Back */}
        <Link href="/blogs" data-testid="back-to-archive" style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.18em', color: '#7a5a18', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', marginBottom: '2.5rem' }}>
          ← {t('BACK TO ARCHIVE', 'लेखागार पर वापस')}
        </Link>

        {/* Category */}
        {post.category && (
          <span style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.2em', color: '#8b1a1a', display: 'block', marginBottom: '1rem' }}>
            {post.category.toUpperCase()}
          </span>
        )}

        {/* Title */}
        <h1 style={{ fontFamily: lang === 'en' ? 'Cinzel, serif' : '"Noto Serif Devanagari", serif', fontSize: 'clamp(1.5rem,3.5vw,2.4rem)', letterSpacing: '0.06em', color: '#f0ece4', lineHeight: 1.25, marginBottom: '1rem' }}>
          {title}
        </h1>
        {subtitle && subtitle !== title && (
          <h2 style={{ fontFamily: lang === 'en' ? '"Noto Serif Devanagari", serif' : 'Cinzel, serif', fontSize: '1.4rem', color: '#9a8a6a', marginBottom: '1.5rem' }}>
            {subtitle}
          </h2>
        )}

        {/* Meta */}
        <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '3rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(201,168,76,0.12)' }}>
          <span style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#7a5a18' }}>{date}</span>
          <span style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#555' }}>·</span>
          <span style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#7a5a18' }}>
            {post.read_time_mins} {t('MIN READ', 'मिनट पढ़ें')}
          </span>
        </div>

        {/* Excerpt */}
        {excerpt && (
          <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '1.1rem', color: '#c9a84c', lineHeight: 1.75, marginBottom: '2.5rem', borderLeft: '2px solid #8b1a1a', paddingLeft: '1.5rem' }}>
            {excerpt}
          </p>
        )}

        {/* Body */}
        <div
          className="blog-prose"
          dangerouslySetInnerHTML={{ __html: sanitizedBody }}
          style={{ fontFamily: '"IM Fell English", serif', fontSize: '1.05rem', color: '#d4c9b0', lineHeight: 1.85 }}
        />

        {/* If only English body exists but viewing Hindi, show a friendly note */}
        {lang === 'hi' && !post.body_hi && (
          <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.85rem', color: '#7a5a18', marginTop: '2rem', borderTop: '1px solid rgba(201,168,76,0.1)', paddingTop: '1rem' }}>
            हिंदी अनुवाद जल्द ही उपलब्ध होगा — फिलहाल मूल अंग्रेज़ी पाठ दिखाया गया है।
          </p>
        )}
      </article>

      {/* Related */}
      {related.length > 0 && (
        <section style={{ maxWidth: '1100px', margin: '0 auto', padding: '3rem 2rem 5rem', borderTop: '1px solid rgba(201,168,76,0.08)' }}>
          <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', letterSpacing: '0.25em', color: '#8b1a1a', marginBottom: '2rem' }}>
            {t('RELATED WRITINGS', 'संबंधित लेख')}
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
            {related.map(p => <BlogCard key={p.id} post={p} />)}
          </div>
        </section>
      )}
    </>
  )
}
