'use client'
import { useState, useEffect } from 'react'
import type { BlogPost } from '@/lib/types'

const CATEGORIES = ['Astrology', 'Marriage', 'Vastu', 'Past Life', 'Numerology', 'Cosmic']

const inputStyle: React.CSSProperties = {
  width: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(201,168,76,0.15)',
  color: '#f0ece4', padding: '0.65rem 0.9rem', fontFamily: '"IM Fell English", serif', fontSize: '0.9rem', outline: 'none',
}
const labelStyle: React.CSSProperties = {
  fontFamily: 'Cinzel, serif', fontSize: '0.62rem', letterSpacing: '0.15em', color: '#7a5a18', display: 'block', marginBottom: '0.35rem',
}

const EMPTY: Partial<BlogPost> = {
  title_en: '', title_hi: '', excerpt_en: '', excerpt_hi: '',
  body_en: '', body_hi: '', category: '', read_time_mins: 5, is_published: false, slug: '',
}

export default function BlogEditor() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [editing, setEditing] = useState<Partial<BlogPost> | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const fetchPosts = async () => {
    setLoading(true)
    const res = await fetch('/api/admin/blogs')
    if (res.ok) setPosts(await res.json())
    setLoading(false)
  }

  useEffect(() => { fetchPosts() }, [])

  const generateSlug = (title: string) =>
    title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

  const save = async () => {
    if (!editing) return
    setSaving(true)
    const method = editing.id ? 'PUT' : 'POST'
    const url = editing.id ? `/api/admin/blogs/${editing.id}` : '/api/admin/blogs'
    const payload = {
      ...editing,
      slug: editing.slug || generateSlug(editing.title_en || ''),
      published_at: editing.is_published ? editing.published_at || new Date().toISOString() : null,
    }
    const res = await fetch(url, {
      method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
    })
    if (res.ok) {
      setEditing(null)
      fetchPosts()
    }
    setSaving(false)
  }

  const deletPost = async (id: string) => {
    if (!confirm('Delete this post?')) return
    await fetch(`/api/admin/blogs/${id}`, { method: 'DELETE' })
    fetchPosts()
  }

  const togglePublish = async (post: BlogPost) => {
    await fetch(`/api/admin/blogs/${post.id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...post, is_published: !post.is_published }),
    })
    fetchPosts()
  }

  if (editing !== null) {
    return (
      <div data-testid="blog-editor">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', letterSpacing: '0.1em', color: '#c9a84c' }}>
            {editing.id ? 'EDIT POST' : 'NEW POST'}
          </h2>
          <button onClick={() => setEditing(null)}
            style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#d4c9b0', background: 'transparent', border: '1px solid rgba(212,201,176,0.2)', padding: '0.4rem 1rem', cursor: 'pointer' }}>
            CANCEL
          </button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div>
            <label style={labelStyle}>TITLE (EN) *</label>
            <input value={editing.title_en || ''} onChange={e => setEditing(p => ({ ...p!, title_en: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>TITLE (HI)</label>
            <input value={editing.title_hi || ''} onChange={e => setEditing(p => ({ ...p!, title_hi: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>SLUG (auto-generated if empty)</label>
            <input value={editing.slug || ''} onChange={e => setEditing(p => ({ ...p!, slug: e.target.value }))} style={inputStyle} />
          </div>
          <div>
            <label style={labelStyle}>CATEGORY</label>
            <select value={editing.category || ''} onChange={e => setEditing(p => ({ ...p!, category: e.target.value }))}
              style={{ ...inputStyle, appearance: 'none' }}>
              <option value="">Select...</option>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label style={labelStyle}>READ TIME (mins)</label>
            <input type="number" value={editing.read_time_mins || 5} min={1}
              onChange={e => setEditing(p => ({ ...p!, read_time_mins: parseInt(e.target.value) }))} style={inputStyle} />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '1.5rem' }}>
            <label style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.15em', color: '#7a5a18', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" checked={editing.is_published || false}
                onChange={e => setEditing(p => ({ ...p!, is_published: e.target.checked }))} />
              PUBLISH
            </label>
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>EXCERPT (EN)</label>
            <textarea value={editing.excerpt_en || ''} rows={2} onChange={e => setEditing(p => ({ ...p!, excerpt_en: e.target.value }))}
              style={{ ...inputStyle, resize: 'vertical' }} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>EXCERPT (HI)</label>
            <textarea value={editing.excerpt_hi || ''} rows={2} onChange={e => setEditing(p => ({ ...p!, excerpt_hi: e.target.value }))}
              style={{ ...inputStyle, resize: 'vertical' }} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>BODY (EN) * — HTML or plain text</label>
            <textarea value={editing.body_en || ''} rows={12} onChange={e => setEditing(p => ({ ...p!, body_en: e.target.value }))}
              style={{ ...inputStyle, resize: 'vertical', minHeight: '250px', fontFamily: 'monospace', fontSize: '0.82rem' }} />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>BODY (HI)</label>
            <textarea value={editing.body_hi || ''} rows={8} onChange={e => setEditing(p => ({ ...p!, body_hi: e.target.value }))}
              style={{ ...inputStyle, resize: 'vertical', minHeight: '160px', fontFamily: 'monospace', fontSize: '0.82rem' }} />
          </div>
        </div>
        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <button onClick={save} disabled={saving}
            style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', padding: '0.75rem 2rem', background: saving ? 'rgba(201,168,76,0.4)' : '#c9a84c', color: '#06040e', border: 'none', cursor: 'pointer' }}>
            {saving ? 'SAVING...' : 'SAVE POST'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div data-testid="blog-list">
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <button onClick={() => setEditing(EMPTY)}
          style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', padding: '0.65rem 1.75rem', background: '#c9a84c', color: '#06040e', border: 'none', cursor: 'pointer' }}>
          + NEW POST
        </button>
      </div>
      {loading ? (
        <p style={{ color: '#7a5a18', fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.2em', textAlign: 'center', padding: '2rem' }}>LOADING...</p>
      ) : (
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              {['Title', 'Category', 'Status', 'Date', 'Actions'].map(h => (
                <th key={h} style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.15em', color: '#7a5a18', padding: '0.75rem 1rem', textAlign: 'left', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {posts.map(p => (
              <tr key={p.id}>
                <td style={{ padding: '0.8rem 1rem', color: '#f0ece4', fontFamily: '"IM Fell English"', fontSize: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.04)', maxWidth: '300px' }}>
                  <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.title_en}</span>
                </td>
                <td style={{ padding: '0.8rem 1rem', color: '#d4c9b0', fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.1em', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{p.category || '—'}</td>
                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  <span style={{ color: p.is_published ? '#4ade80' : '#aaa', fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.1em' }}>
                    {p.is_published ? 'PUBLISHED' : 'DRAFT'}
                  </span>
                </td>
                <td style={{ padding: '0.8rem 1rem', color: '#7a5a18', fontFamily: 'Cinzel', fontSize: '0.65rem', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                  {p.published_at ? new Date(p.published_at).toLocaleDateString() : '—'}
                </td>
                <td style={{ padding: '0.8rem 1rem', borderBottom: '1px solid rgba(255,255,255,0.04)', display: 'flex', gap: '0.5rem' }}>
                  <button onClick={() => setEditing(p)}
                    style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.1em', padding: '0.3rem 0.75rem', background: 'transparent', border: '1px solid rgba(201,168,76,0.2)', color: '#c9a84c', cursor: 'pointer' }}>EDIT</button>
                  <button onClick={() => togglePublish(p)}
                    style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.1em', padding: '0.3rem 0.75rem', background: 'transparent', border: '1px solid rgba(59,108,247,0.2)', color: '#3b6cf7', cursor: 'pointer' }}>
                    {p.is_published ? 'UNPUBLISH' : 'PUBLISH'}</button>
                  <button onClick={() => deletPost(p.id)}
                    style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.1em', padding: '0.3rem 0.75rem', background: 'transparent', border: '1px solid rgba(192,57,43,0.2)', color: '#c0392b', cursor: 'pointer' }}>DELETE</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
