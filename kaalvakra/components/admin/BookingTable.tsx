'use client'
import { useState, useEffect, useCallback } from 'react'
import type { Booking } from '@/lib/types'

const STATUSES = ['all', 'pending', 'paid', 'confirmed', 'completed', 'cancelled']
const STATUS_COLORS: Record<string, string> = {
  pending: '#aaa', paid: '#c9a84c', confirmed: '#3b6cf7', completed: '#4ade80', cancelled: '#c0392b',
}

export default function BookingTable() {
  const [bookings, setBookings] = useState<Booking[]>([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [expanded, setExpanded] = useState<string | null>(null)
  const [notes, setNotes] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState<string | null>(null)

  const fetchBookings = useCallback(async () => {
    setLoading(true)
    const res = await fetch(`/api/admin/bookings${filter !== 'all' ? `?status=${filter}` : ''}`)
    if (res.ok) {
      const data = await res.json()
      setBookings(data)
      const notesMap: Record<string, string> = {}
      data.forEach((b: Booking) => { notesMap[b.id] = b.notes || '' })
      setNotes(notesMap)
    }
    setLoading(false)
  }, [filter])

  useEffect(() => { fetchBookings() }, [fetchBookings])

  const updateStatus = async (id: string, status: string) => {
    setSaving(id)
    await fetch(`/api/admin/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    setSaving(null)
    fetchBookings()
  }

  const saveNotes = async (id: string) => {
    setSaving(id + '-notes')
    await fetch(`/api/admin/bookings/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ notes: notes[id] }),
    })
    setSaving(null)
  }

  const exportCSV = () => {
    const headers = ['ID', 'Service', 'User', 'Email', 'Date', 'Slot', 'Status', 'Payment', 'Amount', 'Currency', 'Created']
    const rows = bookings.map(b => [
      b.id, b.service?.name_en || '', b.user?.name || '', b.user?.email || '',
      b.preferred_date, b.preferred_slot, b.status, b.payment_method || '',
      (b.amount_paid || 0) / 100, b.currency, b.created_at,
    ])
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url; a.download = `bookings-${Date.now()}.csv`; a.click()
    URL.revokeObjectURL(url)
  }

  const th: React.CSSProperties = { fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.15em', color: '#7a5a18', padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid rgba(201,168,76,0.12)' }
  const td: React.CSSProperties = { padding: '0.8rem 1rem', fontFamily: '"IM Fell English"', fontSize: '0.88rem', color: '#d4c9b0', borderBottom: '1px solid rgba(255,255,255,0.04)' }

  return (
    <div data-testid="booking-table">
      {/* Filters */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {STATUSES.map(s => (
            <button key={s} onClick={() => setFilter(s)}
              style={{
                fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.12em', cursor: 'pointer',
                padding: '0.4rem 0.9rem', border: '1px solid rgba(201,168,76,0.2)',
                background: filter === s ? 'rgba(201,168,76,0.15)' : 'transparent',
                color: filter === s ? '#c9a84c' : '#d4c9b0', transition: 'all 0.3s',
              }}>{s.toUpperCase()}</button>
          ))}
        </div>
        <button onClick={exportCSV}
          style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.12em', padding: '0.4rem 1rem', border: '1px solid rgba(59,108,247,0.3)', background: 'transparent', color: '#3b6cf7', cursor: 'pointer' }}>
          EXPORT CSV
        </button>
      </div>

      {loading ? (
        <p style={{ fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.2em', color: '#7a5a18', textAlign: 'center', padding: '3rem' }}>LOADING...</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Service', 'User', 'Date', 'Slot', 'Status', 'Payment', 'Actions'].map(h => (
                  <th key={h} style={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <>
                  <tr key={b.id} style={{ cursor: 'pointer' }} onClick={() => setExpanded(expanded === b.id ? null : b.id)}>
                    <td style={td}>{b.service?.name_en || '—'}</td>
                    <td style={td}>{b.user?.name || b.user?.email || '—'}</td>
                    <td style={{ ...td, fontFamily: 'Cinzel', fontSize: '0.72rem' }}>{b.preferred_date}</td>
                    <td style={{ ...td, fontFamily: 'Cinzel', fontSize: '0.72rem' }}>{b.preferred_slot}</td>
                    <td style={td}>
                      <span style={{ color: STATUS_COLORS[b.status] || '#aaa', fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.1em' }}>
                        {b.status.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ ...td, fontFamily: 'Cinzel', fontSize: '0.72rem' }}>
                      <span style={{ color: b.payment_status === 'paid' ? '#c9a84c' : '#aaa' }}>
                        {b.payment_method?.toUpperCase() || '—'} · {b.payment_status.toUpperCase()}
                      </span>
                    </td>
                    <td style={td}>
                      <select
                        value={b.status}
                        onClick={e => e.stopPropagation()}
                        onChange={e => updateStatus(b.id, e.target.value)}
                        disabled={saving === b.id}
                        style={{ background: '#06040e', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)', padding: '0.3rem', fontFamily: 'Cinzel', fontSize: '0.62rem', cursor: 'pointer' }}
                      >
                        {['pending', 'paid', 'confirmed', 'completed', 'cancelled'].map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                  {expanded === b.id && (
                    <tr key={b.id + '-expanded'}>
                      <td colSpan={7} style={{ padding: '1.5rem', background: 'rgba(201,168,76,0.03)', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                          <div>
                            <p style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#7a5a18', marginBottom: '0.3rem' }}>BIRTH DETAILS</p>
                            <p style={{ color: '#d4c9b0', fontSize: '0.85rem' }}>
                              Email: {b.user?.email}<br />
                              Phone: {b.user?.phone || '—'}<br />
                              DOB: {b.user?.date_of_birth || '—'}<br />
                              TOB: {b.user?.time_of_birth || '—'}<br />
                              POB: {b.user?.place_of_birth || '—'}
                            </p>
                          </div>
                          <div>
                            <p style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#7a5a18', marginBottom: '0.3rem' }}>PAYMENT</p>
                            <p style={{ color: '#d4c9b0', fontSize: '0.85rem' }}>
                              ID: {b.payment_id || '—'}<br />
                              Amount: {b.currency} {((b.amount_paid || 0) / 100)}<br />
                              Method: {b.payment_method || '—'}
                            </p>
                          </div>
                          <div>
                            <p style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#7a5a18', marginBottom: '0.3rem' }}>QUESTIONS</p>
                            <p style={{ color: '#d4c9b0', fontSize: '0.85rem' }}>{b.special_questions || '—'}</p>
                          </div>
                          <div>
                            <p style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.15em', color: '#7a5a18', marginBottom: '0.3rem' }}>ADMIN NOTES</p>
                            <textarea
                              value={notes[b.id] || ''}
                              onChange={e => setNotes(prev => ({ ...prev, [b.id]: e.target.value }))}
                              rows={3}
                              style={{ width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.15)', color: '#f0ece4', padding: '0.5rem', fontFamily: '"IM Fell English"', fontSize: '0.85rem', resize: 'vertical' }}
                            />
                            <button onClick={() => saveNotes(b.id)} disabled={saving === b.id + '-notes'}
                              style={{ marginTop: '0.5rem', fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.12em', padding: '0.35rem 0.9rem', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.2)', color: '#c9a84c', cursor: 'pointer' }}>
                              SAVE NOTES
                            </button>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && (
            <p style={{ textAlign: 'center', padding: '3rem', color: '#555', fontFamily: '"IM Fell English"', fontStyle: 'italic' }}>No bookings found.</p>
          )}
        </div>
      )}
    </div>
  )
}
