import BlogEditor from '@/components/admin/BlogEditor'

export default function AdminBlogsPage() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', letterSpacing: '0.12em', color: '#c9a84c', marginBottom: '0.25rem' }}>BLOG MANAGEMENT</h1>
        <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.88rem', color: '#7a5a18' }}>
          Create, edit, and publish cosmic writings
        </p>
      </div>
      <BlogEditor />
    </div>
  )
}
