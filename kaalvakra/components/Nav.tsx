'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useSession, signIn, signOut } from 'next-auth/react'
import { useLanguage } from '@/lib/LanguageContext'

export default function Nav() {
  const { data: session } = useSession()
  const { lang, toggle } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      data-testid="main-nav"
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: scrolled ? 'rgba(6,4,14,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.12)' : 'none',
        transition: 'background 0.4s ease, border 0.4s ease',
        padding: '1rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      {/* Logo */}
      <Link href="/" style={{ textDecoration: 'none' }}>
        <div style={{ lineHeight: 1.2 }}>
          <div style={{ fontFamily: '"Noto Serif Devanagari", serif', color: '#f0ece4', fontSize: '1rem', letterSpacing: '0.02em' }}>काल वक्र</div>
          <div style={{ fontFamily: '"Cinzel Decorative", serif', color: '#c9a84c', fontSize: '0.65rem', letterSpacing: '0.15em' }}>KAALVAKRA</div>
        </div>
      </Link>

      {/* Desktop nav */}
      <div style={{ display: 'flex', gap: '1.75rem', alignItems: 'center' }} className="hidden md:flex">
        <Link href="/" style={{ fontFamily: 'Cinzel, serif', fontSize: '0.72rem', letterSpacing: '0.18em', color: '#d4c9b0', textDecoration: 'none' }}>{lang === 'en' ? 'HOME' : 'मुख्य'}</Link>
        <Link href="/blogs" style={{ fontFamily: 'Cinzel, serif', fontSize: '0.72rem', letterSpacing: '0.18em', color: '#d4c9b0', textDecoration: 'none' }}>{lang === 'en' ? 'WRITINGS' : 'लेख'}</Link>
        {session && (
          <Link href="/dashboard" style={{ fontFamily: 'Cinzel, serif', fontSize: '0.72rem', letterSpacing: '0.18em', color: '#d4c9b0', textDecoration: 'none' }}>{lang === 'en' ? 'DASHBOARD' : 'डैशबोर्ड'}</Link>
        )}
        <Link
          href="/book"
          data-testid="nav-book-btn"
          style={{
            fontFamily: 'Cinzel, serif', fontSize: '0.72rem', letterSpacing: '0.18em',
            color: '#c9a84c', textDecoration: 'none',
            border: '1px solid rgba(201,168,76,0.5)', padding: '0.35rem 1rem',
            transition: 'all 0.3s ease',
          }}
        >{lang === 'en' ? 'BOOK NOW' : 'अभी बुक करें'}</Link>

        <button
          data-testid="lang-toggle"
          onClick={toggle}
          style={{
            fontFamily: 'Cinzel, serif', fontSize: '0.7rem', letterSpacing: '0.1em',
            color: '#d4c9b0', background: 'transparent',
            border: '1px solid rgba(212,201,176,0.25)', padding: '0.3rem 0.75rem',
            cursor: 'pointer', transition: 'all 0.3s ease',
          }}
        >{lang === 'en' ? 'हि' : 'EN'}</button>

        {session ? (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Link href="/dashboard" style={{ display: 'flex', alignItems: 'center' }}>
              {session.user?.image ? (
                <Image src={session.user.image} alt="Profile" width={30} height={30}
                  style={{ borderRadius: '50%', border: '1px solid rgba(201,168,76,0.5)' }} />
              ) : (
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#8b1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c9a84c', fontSize: '0.75rem', fontFamily: 'Cinzel' }}>
                  {session.user?.name?.[0]}
                </div>
              )}
            </Link>
            <button
              onClick={() => signOut()}
              style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.1em', color: '#8b1a1a', background: 'transparent', border: 'none', cursor: 'pointer' }}
            >{lang === 'en' ? 'OUT' : 'बाहर'}</button>
          </div>
        ) : (
          <button
            data-testid="nav-signin-btn"
            onClick={() => signIn('google')}
            style={{ fontFamily: 'Cinzel', fontSize: '0.7rem', letterSpacing: '0.12em', color: '#d4c9b0', background: 'transparent', border: 'none', cursor: 'pointer' }}
          >{lang === 'en' ? 'SIGN IN' : 'साइन इन'}</button>
        )}
      </div>

      {/* Mobile menu toggle */}
      <button
        className="flex md:hidden"
        onClick={() => setMenuOpen(!menuOpen)}
        style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#c9a84c' }}
      >
        <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
          <line x1="0" y1="1" x2="22" y2="1" stroke="currentColor" strokeWidth="1.5" />
          <line x1="0" y1="8" x2="22" y2="8" stroke="currentColor" strokeWidth="1.5" />
          <line x1="0" y1="15" x2="22" y2="15" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0,
          background: 'rgba(6,4,14,0.98)', backdropFilter: 'blur(16px)',
          borderBottom: '1px solid rgba(201,168,76,0.15)', padding: '1.5rem 2rem',
          display: 'flex', flexDirection: 'column', gap: '1.25rem',
        }}>
          {([['/', lang === 'en' ? 'HOME' : 'मुख्य'], ['/blogs', lang === 'en' ? 'WRITINGS' : 'लेख'], ['/book', lang === 'en' ? 'BOOK NOW' : 'अभी बुक करें'], ...(session ? [['/dashboard', lang === 'en' ? 'DASHBOARD' : 'डैशबोर्ड']] : [])] as [string, string][]).map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setMenuOpen(false)}
              style={{ fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.2em', color: '#d4c9b0', textDecoration: 'none' }}>
              {label}
            </Link>
          ))}
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <button onClick={toggle} style={{ fontFamily: 'Cinzel', fontSize: '0.7rem', color: '#d4c9b0', background: 'transparent', border: '1px solid rgba(212,201,176,0.25)', padding: '0.3rem 0.7rem', cursor: 'pointer' }}>
              {lang === 'en' ? 'हि' : 'EN'}
            </button>
            {session ? (
              <button onClick={() => signOut()} style={{ fontFamily: 'Cinzel', fontSize: '0.7rem', color: '#8b1a1a', background: 'transparent', border: 'none', cursor: 'pointer' }}>{lang === 'en' ? 'SIGN OUT' : 'साइन आउट'}</button>
            ) : (
              <button onClick={() => signIn('google')} style={{ fontFamily: 'Cinzel', fontSize: '0.7rem', color: '#d4c9b0', background: 'transparent', border: 'none', cursor: 'pointer' }}>{lang === 'en' ? 'SIGN IN' : 'साइन इन'}</button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
