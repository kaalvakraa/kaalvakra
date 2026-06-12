'use client'
import Link from 'next/link'
import { useLanguage } from '@/lib/LanguageContext'

export default function Footer() {
  const { lang, t } = useLanguage()
  const year = new Date().getFullYear()

  const navLinks: [string, string, string][] = [
    ['/', 'Home', 'मुख्य'],
    ['/blogs', 'Writings', 'लेख'],
    ['/book', 'Book a Reading', 'पढ़ाई बुक करें'],
    ['/dashboard', 'Dashboard', 'डैशबोर्ड'],
    ['/admin', 'Admin', 'व्यवस्थापक'],
  ]

  const legalLinks: [string, string, string][] = [
    ['/privacy', 'Privacy Policy', 'गोपनीयता नीति'],
    ['/terms', 'Terms of Service', 'सेवा की शर्तें'],
    ['/cookies', 'Cookie Policy', 'कुकी नीति'],
  ]

  return (
    <footer style={{ background: '#060608', borderTop: '1px solid rgba(201,168,76,0.1)', padding: '4rem 2rem 2rem' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{ fontFamily: '"Noto Serif Devanagari", serif', color: '#f0ece4', fontSize: '2rem', marginBottom: '0.25rem' }}>काल वक्र</div>
          <div style={{ fontFamily: '"Cinzel Decorative", serif', color: '#c9a84c', fontSize: '0.9rem', letterSpacing: '0.2em' }}>KAALVAKRA</div>
          <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, #c9a84c, transparent)', margin: '1.25rem auto' }} />
          <p style={{ fontFamily: '"IM Fell English", serif', fontStyle: 'italic', color: '#d4c9b0', fontSize: '0.9rem' }}>
            {t("Where the wheel of time meets the seeker's fate.", 'जहाँ काल का चक्र साधक के भाग्य से मिलता है।')}
          </p>
        </div>

        {/* Nav links */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', marginBottom: '2.5rem' }}>
          {navLinks.map(([href, en, hi]) => (
            <Link key={href} href={href}
              style={{ fontFamily: 'Cinzel, serif', fontSize: '0.72rem', letterSpacing: '0.18em', color: '#d4c9b0', textDecoration: 'none', transition: 'color 0.3s' }}>
              {(lang === 'en' ? en : hi).toUpperCase()}
            </Link>
          ))}
        </div>

        {/* Social icons */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <a href="#" aria-label="Instagram" style={{ color: '#d4c9b0', transition: 'color 0.3s' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="5" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
          </a>
          <a href="#" aria-label="YouTube" style={{ color: '#d4c9b0', transition: 'color 0.3s' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58a2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
              <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="#" aria-label="WhatsApp" style={{ color: '#d4c9b0', transition: 'color 0.3s' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </a>
        </div>

        {/* Divider */}
        <div style={{ width: '100%', height: '1px', background: 'rgba(201,168,76,0.1)', marginBottom: '1.5rem' }} />

        {/* Legal */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
          {legalLinks.map(([href, en, hi]) => (
            <Link key={href} href={href}
              style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#8b8b8b', textDecoration: 'none' }}>
              {(lang === 'en' ? en : hi).toUpperCase()}
            </Link>
          ))}
        </div>

        <p style={{ textAlign: 'center', fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.1em', color: '#555', marginBottom: '0.5rem' }}>
          © {year} KAALVAKRA · {t('ALL RIGHTS RESERVED', 'सर्वाधिकार सुरक्षित')}
        </p>
        <p style={{ textAlign: 'center', fontFamily: '"IM Fell English", serif', fontStyle: 'italic', fontSize: '0.75rem', color: '#444' }}>
          {t('Readings are for guidance and spiritual exploration only.', 'पढ़ाई केवल मार्गदर्शन और आध्यात्मिक अन्वेषण के लिए हैं।')}
        </p>
      </div>
    </footer>
  )
}
