import ServiceEditor from '@/components/admin/ServiceEditor'

export default function AdminServicesPage() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', letterSpacing: '0.12em', color: '#c9a84c', marginBottom: '0.25rem' }}>SERVICE & PRICING EDITOR</h1>
        <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.88rem', color: '#7a5a18' }}>
          Manage offerings and their prices (amounts in paise/cents)
        </p>
      </div>
      <ServiceEditor />
    </div>
  )
}
