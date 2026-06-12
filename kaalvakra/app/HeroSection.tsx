'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'

export default function HeroSection() {
  const { lang } = useLanguage()
  const videoRef = useRef<HTMLVideoElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      if (videoRef.current) videoRef.current.style.transform = `translateY(${y * 0.3}px)`
      if (contentRef.current) contentRef.current.style.transform = `translateY(${y * 0.08}px)`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section
      data-testid="hero-section"
      style={{ height: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    >
      {/* Video */}
      <video
        ref={videoRef}
        autoPlay muted loop playsInline preload="metadata"
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '110%', objectFit: 'cover', zIndex: 1 }}
      >
        <source src="/videos/hero.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 2,
        background: 'linear-gradient(to bottom, rgba(6,4,14,0.35) 0%, rgba(6,4,14,0.55) 50%, rgba(6,4,14,0.92) 100%)',
      }} />

      {/* Content */}
      <div ref={contentRef} style={{ position: 'relative', zIndex: 3, textAlign: 'center', padding: '2rem', maxWidth: '800px' }}>
        {/* Eyebrow */}
        <p style={{
          fontFamily: 'Cinzel, serif', letterSpacing: '0.35em', color: '#c0392b',
          fontSize: '0.78rem', marginBottom: '1.75rem',
          animation: 'fadeInUp 0.8s ease 0.2s both',
        }}>
          काल का द्वार · GATEWAY OF TIME
        </p>

        {/* Hindi title */}
        <h1 style={{
          fontFamily: '"Noto Serif Devanagari", serif',
          fontSize: 'clamp(3.5rem,10vw,8rem)',
          color: '#f0ece4', lineHeight: 1.0,
          textShadow: '0 0 40px rgba(232,65,24,0.35), 0 0 80px rgba(232,65,24,0.15)',
          marginBottom: '0.5rem',
          animation: 'fadeInUp 0.8s ease 0.4s both',
        }}>
          काल वक्र
        </h1>

        {/* Vertical rule */}
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, transparent, #8b1a1a, transparent)', margin: '1rem auto', animation: 'fadeInUp 0.8s ease 0.5s both' }} />

        {/* English title */}
        <h2 style={{
          fontFamily: '"Cinzel Decorative", serif',
          fontSize: 'clamp(1.6rem,4vw,3.2rem)',
          color: '#c9a84c', marginBottom: '1.5rem', letterSpacing: '0.08em',
          animation: 'fadeInUp 0.8s ease 0.6s both',
        }}>
          KaalVakra
        </h2>

        {/* Tagline */}
        <p style={{
          fontFamily: '"IM Fell English", serif', fontStyle: 'italic',
          fontSize: 'clamp(0.9rem,2vw,1.15rem)', color: '#d4c9b0',
          maxWidth: '500px', margin: '0 auto 2.5rem',
          animation: 'fadeInUp 0.8s ease 0.7s both',
        }}>
          {lang === 'en'
            ? '"Where the wheel of time meets the seeker\'s fate."'
            : '"जहाँ काल का चक्र साधक के भाग्य से मिलता है।"'}
        </p>

        {/* CTA buttons */}
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeInUp 0.8s ease 0.85s both' }}>
          <Link
            href="/book"
            data-testid="hero-book-btn"
            style={{
              fontFamily: 'Cinzel, serif', letterSpacing: '0.18em', padding: '0.85rem 2.25rem',
              border: '1px solid rgba(201,168,76,0.7)', color: '#c9a84c', textDecoration: 'none',
              background: 'rgba(6,4,14,0.4)', backdropFilter: 'blur(4px)',
              transition: 'all 0.3s ease', display: 'inline-block', fontSize: '0.78rem',
            }}
          >
            {lang === 'en' ? 'BOOK A READING' : 'पढ़ाई बुक करें'} →
          </Link>
          <a
            href="#services"
            data-testid="hero-services-btn"
            style={{
              fontFamily: 'Cinzel, serif', letterSpacing: '0.18em', padding: '0.85rem 2.25rem',
              border: '1px solid rgba(192,57,43,0.6)', color: '#c0392b', textDecoration: 'none',
              background: 'rgba(6,4,14,0.4)', backdropFilter: 'blur(4px)',
              transition: 'all 0.3s ease', display: 'inline-block', fontSize: '0.78rem',
            }}
          >
            {lang === 'en' ? 'EXPLORE SERVICES' : 'सेवाएं देखें'} ↓
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', zIndex: 3,
        opacity: 0.45, animation: 'fadeInUp 0.8s ease 1.2s both',
      }}>
        <div style={{ width: '1px', height: '36px', background: 'linear-gradient(to bottom, transparent, #c9a84c)' }} />
        <span style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.25em', color: '#c9a84c' }}>SCROLL</span>
      </div>
    </section>
  )
}
