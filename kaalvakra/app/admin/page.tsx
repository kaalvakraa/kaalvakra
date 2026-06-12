import BookingTable from '@/components/admin/BookingTable'

export default function AdminPage() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', letterSpacing: '0.12em', color: '#c9a84c', marginBottom: '0.25rem' }}>BOOKING MANAGEMENT</h1>
        <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.88rem', color: '#7a5a18' }}>
          All bookings — click a row to expand details
        </p>
      </div>
      <BookingTable />
    </div>
  )
}
