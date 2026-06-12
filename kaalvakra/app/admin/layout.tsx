import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Link from 'next/link'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session || session.user?.email !== process.env.ADMIN_EMAIL) {
    redirect('/auth/signin')
  }

  return (
    <div style={{ background: '#06040e', minHeight: '100vh', color: '#f0ece4', position: 'relative', zIndex: 1 }}>
      {/* Admin nav */}
      <div style={{
        position: 'sticky', top: 0, zIndex: 50,
        background: 'rgba(6,4,14,0.97)', borderBottom: '1px solid rgba(201,168,76,0.12)',
        backdropFilter: 'blur(12px)', padding: '0.85rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <span style={{ fontFamily: '"Cinzel Decorative", serif', color: '#c9a84c', fontSize: '0.8rem', letterSpacing: '0.12em' }}>KAALVAKRA ADMIN</span>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {[['/', 'Bookings'], ['/admin/blogs', 'Blogs'], ['/admin/services', 'Services']].map(([href, label]) => (
              <Link key={href} href={href === '/' ? '/admin' : href}
                style={{ fontFamily: 'Cinzel', fontSize: '0.68rem', letterSpacing: '0.15em', color: '#d4c9b0', textDecoration: 'none' }}>
                {label.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.8rem', color: '#7a5a18' }}>{session.user?.email}</span>
          <Link href="/" style={{ fontFamily: 'Cinzel', fontSize: '0.62rem', letterSpacing: '0.1em', color: '#8b1a1a', textDecoration: 'none' }}>← SITE</Link>
        </div>
      </div>
      <div style={{ padding: '2.5rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        {children}
      </div>
    </div>
  )
}
