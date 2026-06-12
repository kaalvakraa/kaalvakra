'use client'
import { useSession, signIn } from 'next-auth/react'
import { ReactNode } from 'react'
import { useLanguage } from '@/lib/LanguageContext'

interface Props {
  children: ReactNode
  callbackUrl?: string
}

export default function AuthGuard({ children, callbackUrl = '/book' }: Props) {
  const { data: session, status } = useSession()
  const { t } = useLanguage()

  if (status === 'loading') {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '50%',
            border: '2px solid rgba(201,168,76,0.2)',
            borderTop: '2px solid #c9a84c',
            animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem',
          }} />
          <p style={{ fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.2em', color: '#7a5a18' }}>
            {t('READING THE STARS...', 'तारों को पढ़ रहे हैं...')}
          </p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div data-testid="auth-guard" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
        <div style={{
          textAlign: 'center', maxWidth: '420px',
          background: 'rgba(6,4,14,0.75)', border: '1px solid rgba(201,168,76,0.2)',
          padding: '3rem 2.5rem', backdropFilter: 'blur(12px)',
        }}>
          <div style={{ fontFamily: '"Cinzel Decorative", serif', fontSize: '0.85rem', letterSpacing: '0.15em', color: '#c9a84c', marginBottom: '1.5rem' }}>
            KAALVAKRA
          </div>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.2rem', letterSpacing: '0.1em', color: '#f0ece4', marginBottom: '0.75rem' }}>
            {t('Sign In Required', 'साइन इन आवश्यक')}
          </h2>
          <p style={{ fontFamily: '"IM Fell English", serif', fontStyle: 'italic', fontSize: '0.9rem', color: '#d4c9b0', lineHeight: 1.6, marginBottom: '2rem' }}>
            {t('To access the cosmic readings and book a session, please sign in with your Google account.', 'ब्रह्मांडीय पढ़ाई तक पहुँचने और सत्र बुक करने के लिए, कृपया अपने गूगल खाते से साइन इन करें।')}
          </p>
          <button
            data-testid="google-signin-btn"
            onClick={() => signIn('google', { callbackUrl })}
            style={{
              fontFamily: 'Cinzel, serif', fontSize: '0.75rem', letterSpacing: '0.15em',
              color: '#06040e', background: '#c9a84c', border: 'none',
              padding: '0.85rem 2.5rem', cursor: 'pointer',
              transition: 'opacity 0.3s',
              display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0 auto',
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
        </div>
      </div>
    )
  }

  return <>{children}</>
}
