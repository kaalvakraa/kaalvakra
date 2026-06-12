import Footer from '@/components/Footer'

export default function TermsPage() {
  return (
    <main style={{ background: '#06040e', color: '#f0ece4', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', padding: '8rem 2rem 5rem' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.8rem', letterSpacing: '0.08em', color: '#c9a84c', marginBottom: '0.5rem' }}>Terms of Service</h1>
        <div style={{ width: '40px', height: '1px', background: '#8b1a1a', marginBottom: '3rem' }} />
        <div style={{ fontFamily: '"IM Fell English", serif', fontSize: '1rem', color: '#d4c9b0', lineHeight: 1.8 }}>
          <p style={{ marginBottom: '1.5rem' }}>Last updated: January 2025</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>NATURE OF SERVICES</h2>
          <p style={{ marginBottom: '1rem' }}>KaalVakra provides astrological readings, Vastu consultations, numerology analysis, and spiritual guidance. All readings are for guidance and spiritual exploration only. They do not constitute professional medical, legal, or financial advice.</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>BOOKING & PAYMENT</h2>
          <p style={{ marginBottom: '1rem' }}>Sessions are confirmed upon successful payment. We accept payments via Razorpay (INR) and Stripe (USD). Prices are displayed in both currencies at checkout.</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>CANCELLATION & REFUNDS</h2>
          <p style={{ marginBottom: '1rem' }}>Full refunds are available for cancellations made at least 48 hours before the scheduled session. No refunds are available for cancellations within 48 hours of the session.</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>DISCLAIMER</h2>
          <p style={{ marginBottom: '1rem' }}>Astrological and spiritual guidance is subjective and interpretive. KaalVakra does not guarantee specific outcomes from readings. Use guidance received at your own discretion.</p>

          <h2 style={{ fontFamily: 'Cinzel', fontSize: '1rem', color: '#f0ece4', margin: '2rem 0 0.75rem' }}>CONTACT</h2>
          <p>For any concerns: kaalvakra@gmail.com</p>
        </div>
      </div>
      <Footer />
    </main>
  )
}
