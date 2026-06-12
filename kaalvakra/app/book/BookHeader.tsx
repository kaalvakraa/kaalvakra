'use client'
import { useLanguage } from '@/lib/LanguageContext'

export default function BookHeader() {
  const { t } = useLanguage()
  return (
    <div style={{ paddingTop: '6rem', paddingBottom: '1rem', textAlign: 'center', padding: '6rem 2rem 1rem' }}>
      <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.3em', color: '#8b1a1a', marginBottom: '0.6rem' }}>
        {t('BOOKING · बुकिंग', 'बुकिंग · BOOKING')}
      </p>
      <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.5rem,3.5vw,2.4rem)', letterSpacing: '0.08em', color: '#c9a84c', marginBottom: '0.5rem' }}>
        {t('Book a Reading', 'पढ़ाई बुक करें')}
      </h1>
      <p style={{ fontFamily: '"Noto Serif Devanagari", serif', fontSize: '1.1rem', color: '#9a8a6a', marginBottom: '0.75rem' }}>
        {t('पढ़ाई बुक करें', 'Book a Reading')}
      </p>
      <div style={{ width: '50px', height: '1px', background: 'linear-gradient(to right, transparent, #8b1a1a, transparent)', margin: '0 auto' }} />
    </div>
  )
}
