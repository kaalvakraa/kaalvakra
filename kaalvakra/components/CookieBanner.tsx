'use client'
import { useState, useEffect } from 'react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('kv_cookies')
    if (!accepted) setVisible(true)
  }, [])

  const accept = () => {
    localStorage.setItem('kv_cookies', '1')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      data-testid="cookie-banner"
      style={{
        position: 'fixed', bottom: '1.5rem', left: '50%', transform: 'translateX(-50%)',
        zIndex: 200, maxWidth: '600px', width: 'calc(100% - 2rem)',
        background: 'rgba(6,4,14,0.97)', backdropFilter: 'blur(16px)',
        border: '1px solid rgba(201,168,76,0.3)', padding: '1.25rem 1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: '1.5rem', flexWrap: 'wrap',
      }}
    >
      <p style={{ fontFamily: '"IM Fell English", serif', fontStyle: 'italic', fontSize: '0.85rem', color: '#d4c9b0', flex: 1 }}>
        We use cookies to ensure your journey through the cosmos remains seamless.{' '}
        <a href="/cookies" style={{ color: '#c9a84c', textDecoration: 'none' }}>Learn more</a>
      </p>
      <button
        data-testid="cookie-accept"
        onClick={accept}
        style={{
          fontFamily: 'Cinzel, serif', fontSize: '0.68rem', letterSpacing: '0.15em',
          color: '#06040e', background: '#c9a84c', border: 'none',
          padding: '0.5rem 1.25rem', cursor: 'pointer', whiteSpace: 'nowrap',
          transition: 'opacity 0.3s',
        }}
      >ACCEPT</button>
    </div>
  )
}
