'use client'
import { useState, useEffect, Suspense } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import AuthGuard from '@/components/AuthGuard'
import Footer from '@/components/Footer'
import type { Booking } from '@/lib/types'
import { useLanguage } from '@/lib/LanguageContext'

const STATUS_COLORS: Record<string, string> = {
  pending: '#aaa', paid: '#c9a84c', confirmed: '#3b6cf7', completed: '#4ade80', cancelled: '#c0392b',
}

const inputStyle: React.CSSProperties = {
  width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.15)',
  color: '#f0ece4', padding: '0.6rem 0.85rem', fontFamily: '"IM Fell English", serif', fontSize: '0.9rem', outline: 'none',
}
const labelStyle: React.CSSProperties = {
  fontFamily: 'Cinzel, serif', fontSize: '0.62rem', letterSpacing: '0.15em', color: '#7a5a18', display: 'block', marginBottom: '0.35rem',
}

function DashboardContent() {
  const { data: session } = useSession()
  const { lang, t } = useLanguage()
  const router = useRouter()
  const searchParams = useSearchParams()
  const bookingSuccess = searchParams.get('booking') === 'success'

  const [bookings, setBookings] = useState<Booking[]>([])
  const [profile, setProfile] = useState({ phone: '', date_of_birth: '', time_of_birth: '', place_of_birth: '' })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const fetchBookings = async () => {
      const res = await fetch('/api/bookings')
      if (res.ok) setBookings(await res.json())
    }
    const fetchProfile = async () => {
      const res = await fetch('/api/user/profile')
      if (res.ok) {
        const data = await res.json()
        setProfile({
          phone: data.phone || '',
          date_of_birth: data.date_of_birth || '',
          time_of_birth: data.time_of_birth || '',
          place_of_birth: data.place_of_birth || '',
        })
      }
    }
    fetchBookings()
    fetchProfile()
  }, [])

  const saveProfile = async () => {
    setSaving(true)
    const res = await fetch('/api/user/profile', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(profile),
    })
    if (res.ok) { setSaved(true); setTimeout(() => setSaved(false), 3000) }
    setSaving(false)
  }

  return (
    <main style={{ background: '#06040e', color: '#f0ece4', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '7rem 2rem 5rem' }}>

        {/* Success banner */}
        {bookingSuccess && (
          <div data-testid="booking-success" style={{ background: 'rgba(74,222,128,0.08)', border: '1px solid rgba(74,222,128,0.3)', padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ color: '#4ade80', fontSize: '1.1rem' }}>✓</span>
            <p style={{ fontFamily: '"IM Fell English"', color: '#4ade80', fontSize: '0.9rem' }}>
              {t('Your booking is confirmed. A confirmation email has been sent.', 'आपकी बुकिंग की पुष्टि हो गई है। एक पुष्टि ईमेल भेजा गया है।')}
            </p>
          </div>
        )}

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '3.5rem' }}>
          {session?.user?.image ? (
            <Image src={session.user.image} alt="Profile" width={64} height={64} style={{ borderRadius: '50%', border: '1px solid rgba(201,168,76,0.4)' }} />
          ) : (
            <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#1a0a08', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Cinzel', fontSize: '1.5rem', color: '#c9a84c' }}>
              {session?.user?.name?.[0]}
            </div>
          )}
          <div>
            <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', letterSpacing: '0.1em', color: '#f0ece4', marginBottom: '0.25rem' }}>
              {session?.user?.name}
            </h1>
            <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.85rem', color: '#7a5a18' }}>{session?.user?.email}</p>
          </div>
        </div>

        {/* Profile section */}
        <section style={{ marginBottom: '4rem' }}>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', letterSpacing: '0.2em', color: '#c9a84c', marginBottom: '1.5rem' }}>{t('YOUR BIRTH PROFILE', 'आपका जन्म प्रोफ़ाइल')}</h2>
          <div style={{ background: 'rgba(6,4,14,0.6)', border: '1px solid rgba(201,168,76,0.12)', padding: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
              <div>
                <label style={labelStyle}>{t('PHONE / WHATSAPP', 'फोन / व्हाट्सएप')}</label>
                <input value={profile.phone} onChange={e => setProfile(p => ({ ...p, phone: e.target.value }))} style={inputStyle} placeholder="+91 9999999999" />
              </div>
              <div>
                <label style={labelStyle}>{t('DATE OF BIRTH', 'जन्म तिथि')}</label>
                <input type="date" value={profile.date_of_birth} onChange={e => setProfile(p => ({ ...p, date_of_birth: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>{t('TIME OF BIRTH', 'जन्म समय')}</label>
                <input type="time" value={profile.time_of_birth} onChange={e => setProfile(p => ({ ...p, time_of_birth: e.target.value }))} style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>{t('PLACE OF BIRTH', 'जन्म स्थान')}</label>
                <input value={profile.place_of_birth} onChange={e => setProfile(p => ({ ...p, place_of_birth: e.target.value }))} style={inputStyle} placeholder={t('City, Country', 'शहर, देश')} />
              </div>
            </div>
            <button
              data-testid="save-profile-btn"
              onClick={saveProfile}
              disabled={saving}
              style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', padding: '0.7rem 2rem', background: saved ? 'rgba(74,222,128,0.15)' : saving ? 'rgba(201,168,76,0.4)' : '#c9a84c', color: saved ? '#4ade80' : '#06040e', border: saved ? '1px solid rgba(74,222,128,0.4)' : 'none', cursor: 'pointer', transition: 'all 0.3s' }}>
              {saved ? t('SAVED ✓', 'सहेजा गया ✓') : saving ? t('SAVING...', 'सहेज रहे हैं...') : t('SAVE PROFILE', 'प्रोफ़ाइल सहेजें')}
            </button>
          </div>
        </section>

        {/* Booking history */}
        <section>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', letterSpacing: '0.2em', color: '#c9a84c', marginBottom: '1.5rem' }}>{t('BOOKING HISTORY', 'बुकिंग इतिहास')}</h2>
          {bookings.length === 0 ? (
            <div style={{ background: 'rgba(6,4,14,0.6)', border: '1px solid rgba(201,168,76,0.1)', padding: '3rem', textAlign: 'center' }}>
              <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', color: '#7a5a18', fontSize: '1rem' }}>
                {t('No bookings yet. Your cosmic journey awaits.', 'अभी तक कोई बुकिंग नहीं। आपकी ब्रह्मांडीय यात्रा आपका इंतज़ार कर रही है।')}
              </p>
              <a href="/book" style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', color: '#c9a84c', textDecoration: 'none', border: '1px solid rgba(201,168,76,0.3)', padding: '0.6rem 1.5rem', display: 'inline-block', marginTop: '1.5rem' }}>
                {t('BOOK A READING', 'पढ़ाई बुक करें')} →
              </a>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr>
                    {[t('Service', 'सेवा'), t('Date', 'तिथि'), t('Slot', 'स्लॉट'), t('Status', 'स्थिति'), t('Payment', 'भुगतान'), ''].map((h, idx) => (
                      <th key={idx} style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#7a5a18', padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td style={{ padding: '0.85rem 1rem', color: '#f0ece4', fontFamily: '"IM Fell English"', fontSize: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{(lang === 'en' ? b.service?.name_en : b.service?.name_hi) || '—'}</td>
                      <td style={{ padding: '0.85rem 1rem', color: '#d4c9b0', fontFamily: 'Cinzel', fontSize: '0.7rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{b.preferred_date}</td>
                      <td style={{ padding: '0.85rem 1rem', color: '#d4c9b0', fontFamily: 'Cinzel', fontSize: '0.68rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{b.preferred_slot}</td>
                      <td style={{ padding: '0.85rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <span style={{ color: STATUS_COLORS[b.status] || '#aaa', fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.1em' }}>{b.status.toUpperCase()}</span>
                      </td>
                      <td style={{ padding: '0.85rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        <span style={{ color: b.payment_status === 'paid' ? '#c9a84c' : '#aaa', fontFamily: 'Cinzel', fontSize: '0.62rem' }}>{b.payment_status.toUpperCase()}</span>
                      </td>
                      <td style={{ padding: '0.85rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                        {b.status === 'completed' && (
                          <a href={`/book?service=${b.service?.slug}`} style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.1em', color: '#c9a84c', textDecoration: 'none', border: '1px solid rgba(201,168,76,0.2)', padding: '0.3rem 0.75rem' }}>
                            {t('BOOK AGAIN', 'फिर से बुक करें')}
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
      <Footer />
    </main>
  )
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div style={{ background: '#06040e', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '50%', border: '2px solid rgba(201,168,76,0.2)', borderTop: '2px solid #c9a84c', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
          <p style={{ fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.2em', color: '#7a5a18' }}>LOADING...</p>
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      </div>
    }>
      <AuthGuard callbackUrl="/dashboard">
        <DashboardContent />
      </AuthGuard>
    </Suspense>
  )
}
