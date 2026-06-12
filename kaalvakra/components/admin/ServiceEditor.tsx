'use client'
import { useState, useEffect } from 'react'
import type { Service } from '@/lib/types'

const inputStyle: React.CSSProperties = {
  width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.15)',
  color: '#f0ece4', padding: '0.65rem 0.9rem', fontFamily: '"IM Fell English", serif', fontSize: '0.9rem', outline: 'none',
}
const labelStyle: React.CSSProperties = {
  fontFamily: 'Cinzel, serif', fontSize: '0.62rem', letterSpacing: '0.15em', color: '#7a5a18', display: 'block', marginBottom: '0.35rem',
}

export default function ServiceEditor() {
  const [services, setServices] = useState<Service[]>([])
  const [editing, setEditing] = useState<Partial<Service> | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const fetchServices = async () => {
    setLoading(true)
    const res = await fetch('/api/admin/services')
    if (res.ok) setServices(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchServices() }, [])

  const save = async () => {
    if (!editing) return
    setSaving(true)
    const method = editing.id ? 'PUT' : 'POST'
    const url = editing.id ? `/api/admin/services/${editing.id}` : '/api/admin/services'
    const res = await fetch(url, {
      method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editing),
    })
    if (res.ok) { setEditing(null); fetchServices() }
    setSaving(false)
  }

  const EMPTY: Partial<Service> = {
    slug: '', name_en: '', name_hi: '', description_en: '', description_hi: '',
    price_inr: 0, price_usd: 0, duration_mins: 60, is_active: true,
  }

  if (editing !== null) {
    return (
      <div data-testid="service-editor">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', letterSpacing: '0.1em', color: '#c9a84c' }}>
            {editing.id ? 'EDIT SERVICE' : 'NEW SERVICE'}
          </h2>
          <button onClick={() => setEditing(null)}
            style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#d4c9b0', background: 'transparent', border: '1px solid rgba(212,201,176,0.2)', padding: '0.4rem 1rem', cursor: 'pointer' }}>CANCEL</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={labelStyle}>NAME (EN) *</label>
            <input value={editing.name_en || ''} onChange={e => setEditing(p => ({ ...p!, name_en: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>NAME (HI)</label>
            <input value={editing.name_hi || ''} onChange={e => setEditing(p => ({ ...p!, name_hi: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>SLUG *</label>
            <input value={editing.slug || ''} onChange={e => setEditing(p => ({ ...p!, slug: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>DURATION (mins)</label>
            <input type="number" value={editing.duration_mins || 60} min={15} onChange={e => setEditing(p => ({ ...p!, duration_mins: parseInt(e.target.value) }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>PRICE (INR in paise, e.g. 350000 = ₹3500)</label>
            <input type="number" value={editing.price_inr || 0} min={0} onChange={e => setEditing(p => ({ ...p!, price_inr: parseInt(e.target.value) }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>PRICE (USD in cents, e.g. 4200 = $42)</label>
            <input type="number" value={editing.price_usd || 0} min={0} onChange={e => setEditing(p => ({ ...p!, price_usd: parseInt(e.target.value) }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>STRIPE PRICE ID (optional)</label>
            <input value={editing.stripe_price_id || ''} onChange={e => setEditing(p => ({ ...p!, stripe_price_id: e.target.value }))} style={inputStyle} placeholder="price_xxx" />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '1.5rem' }}>
            <label style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.15em', color: '#7a5a18', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" checked={editing.is_active !== false} onChange={e => setEditing(p => ({ ...p!, is_active: e.target.checked }))} />
              ACTIVE
            </label>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>DESCRIPTION (EN)</label>
            <textarea value={editing.description_en || ''} rows={3} onChange={e => setEditing(p => ({ ...p!, description_en: e.target.value }))} style={{ ...inputStyle, resize: 'vertical' }} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>DESCRIPTION (HI)</label>
            <textarea value={editing.description_hi || ''} rows={3} onChange={e => setEditing(p => ({ ...p!, description_hi: e.target.value }))} style={{ ...inputStyle, resize: 'vertical' }} />
          </div>
        </div>
        <div style={{ marginTop: '2rem' }}>
          <button onClick={save} disabled={saving}
            style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', padding: '0.75rem 2rem', background: saving ? 'rgba(201,168,76,0.4)' : '#c9a84c', color: '#06040e', border: 'none', cursor: 'pointer' }}>
            {saving ? 'SAVING...' : 'SAVE SERVICE'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div data-testid="service-list">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button onClick={() => setEditing(EMPTY)}
          style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', padding: '0.65rem 1.75rem', background: '#c9a84c', color: '#06040e', border: 'none', cursor: 'pointer' }}>
          + NEW SERVICE
        </button>
      </div>
      {loading ? (
        <p style={{ color: '#7a5a18', fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.2em', textAlign: 'center', padding: '2rem' }}>LOADING...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Name', 'Slug', 'Price INR', 'Price USD', 'Duration', 'Status', 'Actions'].map(h => (
                <th key={h} style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.12em', color: '#7a5a18', padding: '0.75rem 0.75rem', textAlign: 'left', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {services.map(s => (
              <tr key={s.id}>
                <td style={{ padding: '0.7rem 0.75rem', color: '#f0ece4', fontFamily: '"IM Fell English"', fontSize: '0.88rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{s.name_en}</td>
                <td style={{ padding: '0.7rem 0.75rem', color: '#7a5a18', fontFamily: 'monospace', fontSize: '0.78rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{s.slug}</td>
                <td style={{ padding: '0.7rem 0.75rem', color: '#c9a84c', fontFamily: 'Cinzel', fontSize: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>₹{(s.price_inr / 100).toLocaleString('en-IN')}</td>
                <td style={{ padding: '0.7rem 0.75rem', color: '#c9a84c', fontFamily: 'Cinzel', fontSize: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>${(s.price_usd / 100).toFixed(0)}</td>
                <td style={{ padding: '0.7rem 0.75rem', color: '#d4c9b0', fontFamily: 'Cinzel', fontSize: '0.72rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{s.duration_mins}m</td>
                <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: s.is_active ? '#4ade80' : '#c0392b', fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.1em' }}>
                    {s.is_active ? 'ACTIVE' : 'INACTIVE'}
                  </span>
                </td>
                <td style={{ padding: '0.7rem 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <button onClick={() => setEditing(s)}
                    style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.1em', padding: '0.3rem 0.75rem', background: 'transparent', border: '1px solid rgba(201,168,76,0.2)', color: '#c9a84c', cursor: 'pointer' }}>EDIT</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
