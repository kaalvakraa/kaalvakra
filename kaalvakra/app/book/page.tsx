import { createServerClient } from '@/lib/supabase'
import type { Service } from '@/lib/types'
import BookingForm from '@/components/BookingForm'
import BookHeader from './BookHeader'
import Footer from '@/components/Footer'

interface PageProps {
  searchParams: { service?: string }
}

export default async function BookPage({ searchParams }: PageProps) {
  let services: Service[] = []
  try {
    const supabase = createServerClient()
    const { data } = await supabase.from('services').select('*').eq('is_active', true).order('created_at')
    services = data || []
  } catch {
    services = []
  }

  const defaultServiceSlug = typeof searchParams?.service === 'string' ? searchParams.service : undefined

  return (
    <main style={{ background: '#06040e', color: '#f0ece4', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <BookHeader />
      <BookingForm services={services} defaultServiceSlug={defaultServiceSlug} />
      <Footer />
    </main>
  )
}
