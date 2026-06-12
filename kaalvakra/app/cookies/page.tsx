import Footer from '@/components/Footer'

export default function CookiesPage() {
  return (
    <main style={{ background: '#06040e', color: '#f0ece4', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '8rem 2rem 5rem' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.8rem', letterSpacing: '0.08em', color: '#c9a84c', marginBottom: '0.5rem' }}>Cookie Policy</h1>
        <div style={{ width: '40px', height: '1px', background: '#8b1a1a', marginBottom: '3rem' }} />
        <div style={{ fontFamily: '"IM Fell English", serif', fontSize: '1rem', color: '#d4c9b0', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '1.5rem' }}>Last updated: January 2025</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>WHAT ARE COOKIES</h2>
          <p style={{ marginBottom: '1rem' }}>Cookies are small text files stored in your browser. We use them to remember your preferences and keep your session active.</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>COOKIES WE USE</h2>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2, marginBottom: '1rem' }}>
            <li><strong>Session cookies</strong> — Keep you signed in during your visit (NextAuth.js)</li>
            <li><strong>Preference cookies</strong> — Remember your language choice (EN/HI)</li>
            <li><strong>Consent cookie</strong> — Records your cookie consent decision</li>
          </ul>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>THIRD-PARTY COOKIES</h2>
          <p style={{ marginBottom: '1rem' }}>Payment providers (Razorpay, Stripe) may set their own cookies during the checkout process. These are governed by their respective privacy policies.</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>MANAGING COOKIES</h2>
          <p>You can control cookies through your browser settings. Note that disabling cookies may affect site functionality, including the ability to sign in and book sessions.</p>
        </div>
      </div>
      <Footer />
    </main>
  )
}
