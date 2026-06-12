'use client'
import { signIn } from 'next-auth/react'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { useLanguage } from '@/lib/LanguageContext'

function SignInContent() {
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/'
  const { t } = useLanguage()

  return (
    <main style={{ background: '#06040e', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', position: 'relative', zIndex: 1 }}>
      <div style={{
        width: '100%', maxWidth: '420px', textAlign: 'center',
        background: 'rgba(6,4,14,0.8)', border: '1px solid rgba(201,168,76,0.2)',
        backdropFilter: 'blur(16px)', padding: '3.5rem 2.5rem',
      }}>
        {/* Logo */}
        <div style={{ marginBottom: '2.5rem' }}>
          <div style={{ fontFamily: '"Noto Serif Devanagari", serif', color: '#f0ece4', fontSize: '1.8rem', marginBottom: '0.25rem' }}>काल वक्र</div>
          <div style={{ fontFamily: '"Cinzel Decorative", serif', color: '#c9a84c', fontSize: '0.8rem', letterSpacing: '0.18em' }}>KAALVAKRA</div>
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, #8b1a1a, transparent)', margin: '1.25rem auto' }} />
        </div>

        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', letterSpacing: '0.12em', color: '#f0ece4', marginBottom: '0.75rem' }}>
          {t('Welcome, Seeker', 'स्वागत है, साधक')}
        </h1>
        <p style={{ fontFamily: '"IM Fell English", serif', fontStyle: 'italic', fontSize: '0.88rem', color: '#d4c9b0', lineHeight: 1.65, marginBottom: '2.5rem' }}>
          {t('Sign in to book your cosmic reading and access the archive of ancient wisdom.', 'अपनी ब्रह्मांडीय पढ़ाई बुक करने और प्राचीन ज्ञान के लेखागार तक पहुँचने के लिए साइन इन करें।')}
        </p>

        <button
          data-testid="google-signin-page-btn"
          onClick={() => signIn('google', { callbackUrl })}
          style={{
            width: '100%', fontFamily: 'Cinzel, serif', fontSize: '0.75rem', letterSpacing: '0.15em',
            color: '#06040e', background: '#c9a84c', border: 'none',
            padding: '0.95rem 2rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
            transition: 'opacity 0.3s',
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          {t('CONTINUE WITH GOOGLE', 'गूगल से जारी रखें')}
        </button>

        <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.75rem', color: '#555', marginTop: '2rem', lineHeight: 1.5 }}>
          {t('By signing in, you agree to our', 'साइन इन करके, आप हमारी ')}{' '}
          <a href="/terms" style={{ color: '#7a5a18', textDecoration: 'none' }}>{t('Terms', 'शर्तों')}</a>{' '}{t('and', 'और')}{' '}
          <a href="/privacy" style={{ color: '#7a5a18', textDecoration: 'none' }}>{t('Privacy Policy', 'गोपनीयता नीति')}</a>{t('.', ' से सहमत हैं।')}
        </p>
      </div>
    </main>
  )
}

export default function SignInPage() {
  return (
    <Suspense>
      <SignInContent />
    </Suspense>
  )
}
