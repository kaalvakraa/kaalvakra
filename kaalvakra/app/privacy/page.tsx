import Footer from '@/components/Footer'

function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main style={{ background: '#06040e', color: '#f0ece4', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '8rem 2rem 5rem' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.8rem', letterSpacing: '0.08em', color: '#c9a84c', marginBottom: '0.5rem' }}>{title}</h1>
        <div style={{ width: '40px', height: '1px', background: '#8b1a1a', marginBottom: '3rem' }} />
        <div style={{ fontFamily: '"IM Fell English", serif', fontSize: '1rem', color: '#d4c9b0', lineHeight: 1.8 }}>
          {children}
        </div>
      </div>
      <Footer />
    </main>
  )
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p style={{ marginBottom: '1.5rem' }}>Last updated: January 2025</p>

      <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem', letterSpacing: '0.06em' }}>INFORMATION WE COLLECT</h2>
      <p style={{ marginBottom: '1rem' }}>When you book a session, we collect your name, email address, phone number, and birth details (date, time, place of birth). This information is used solely to provide astrological consultation services.</p>

      <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem', letterSpacing: '0.06em' }}>HOW WE USE YOUR INFORMATION</h2>
      <ul style={{ paddingLeft: '1.5rem', marginBottom: '1rem', lineHeight: 2 }}>
        <li>To provide and personalize astrological readings</li>
        <li>To send booking confirmations and session reminders</li>
        <li>To process payments securely via Razorpay or Stripe</li>
        <li>To improve our services</li>
      </ul>

      <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem', letterSpacing: '0.06em' }}>DATA SECURITY</h2>
      <p style={{ marginBottom: '1rem' }}>Your birth details and personal information are encrypted and never shared with third parties. Payment information is processed entirely by Razorpay/Stripe and never stored on our servers.</p>

      <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem', letterSpacing: '0.06em' }}>YOUR RIGHTS</h2>
      <p style={{ marginBottom: '1rem' }}>You may request deletion of your account and associated data at any time by contacting us at kaalvakra@gmail.com.</p>

      <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem', letterSpacing: '0.06em' }}>CONTACT</h2>
      <p>For privacy concerns, contact: kaalvakra@gmail.com</p>
    </LegalPage>
  )
}
