'use client'
import { useLanguage } from '@/lib/LanguageContext'

export default function BlogsHero() {
  const { t } = useLanguage()
  return (
    <section style={{ paddingTop: '8rem', paddingBottom: '5rem', textAlign: 'center', padding: '8rem 2rem 5rem', borderBottom: '1px solid rgba(201,168,76,0.08)' }}>
      <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.3em', color: '#8b1a1a', marginBottom: '0.75rem' }}>
        {t('WRITINGS · लेखागार', 'लेखागार · WRITINGS')}
      </p>
      <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,3rem)', letterSpacing: '0.08em', color: '#c9a84c', marginBottom: '0.75rem' }}>
        {t('The Archive', 'लेखागार')}
      </h1>
      <p style={{ fontFamily: '"Noto Serif Devanagari", serif', fontSize: '1.3rem', color: '#9a8a6a' }}>
        {t('ज्ञान का भंडार', 'Treasury of Wisdom')}
      </p>
      <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, #8b1a1a, transparent)', margin: '1.5rem auto 0' }} />
    </section>
  )
}
