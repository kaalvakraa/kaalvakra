import Link from 'next/link'
import { createServerClient } from '@/lib/supabase'
import type { Service, BlogPost } from '@/lib/types'
import ServiceCard from '@/components/ServiceCard'
import BlogCard from '@/components/BlogCard'
import SriYantra from '@/components/SriYantra'
import Footer from '@/components/Footer'
import HeroSection from './HeroSection'
import T from '@/components/T'

export const revalidate = 3600

async function getData() {
  try {
    const supabase = createServerClient()
    const [{ data: services }, { data: blogs }] = await Promise.all([
      supabase.from('services').select('*').eq('is_active', true).order('created_at').limit(6),
      supabase.from('blog_posts').select('*').eq('is_published', true).order('published_at', { ascending: false }).limit(3),
    ])
    return { services: services || [], blogs: blogs || [] }
  } catch {
    return { services: [] as Service[], blogs: [] as BlogPost[] }
  }
}

export default async function HomePage() {
  const { services, blogs } = await getData()

  return (
    <main style={{ background: '#06040e', color: '#f0ece4', position: 'relative', zIndex: 1 }}>
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Section 2: About */}
      <section id="about" style={{ padding: '7rem 2rem', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          <div>
            <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.3em', color: '#8b1a1a', marginBottom: '1rem' }}>
              <T en="ABOUT · परिचय" hi="परिचय · ABOUT" />
            </p>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.5rem,3vw,2.2rem)', letterSpacing: '0.06em', color: '#c9a84c', marginBottom: '1.5rem', lineHeight: 1.25 }}>
              <T en="The Ancient Science of Time" hi="समय का प्राचीन विज्ञान" />
            </h2>
            <div style={{ width: '40px', height: '1px', background: '#8b1a1a', marginBottom: '1.75rem' }} />
            <p style={{ fontFamily: '"IM Fell English", serif', fontSize: '1.05rem', color: '#d4c9b0', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              <T
                en="KaalVakra (काल वक्र — Wheel of Time) is a sacred intersection where ancient Vedic wisdom meets the seeking soul. Every birth chart is a cosmic map, every transit a whisper of what was ordained at the moment of your arrival."
                hi="काल वक्र — समय का पहिया — एक पवित्र संगम है जहाँ प्राचीन वैदिक ज्ञान साधक की आत्मा से मिलता है। हर जन्म कुंडली एक ब्रह्मांडीय मानचित्र है, हर गोचर उस क्षण का संदेश जो आपके आगमन पर निर्धारित था।"
              />
            </p>
            <p style={{ fontFamily: '"IM Fell English", serif', fontStyle: 'italic', fontSize: '0.95rem', color: '#9a8a6a', lineHeight: 1.75 }}>
              <T
                en="Our readings draw from Jyotish, Vastu Shastra, Numerology, and intuitive spiritual guidance — woven together to illuminate the path ahead and illuminate what time has hidden."
                hi="हमारी पढ़ाई ज्योतिष, वास्तु शास्त्र, अंक ज्योतिष और आत्मिक मार्गदर्शन से बुनी जाती है — आगे का मार्ग प्रकाशित करने और जो समय ने छुपाया है उसे उजागर करने के लिए।"
              />
            </p>
            <div style={{ marginTop: '2.5rem' }}>
              <Link href="/book" style={{
                fontFamily: 'Cinzel, serif', fontSize: '0.72rem', letterSpacing: '0.18em',
                color: '#c9a84c', textDecoration: 'none', border: '1px solid rgba(201,168,76,0.4)',
                padding: '0.75rem 2rem', transition: 'all 0.3s ease', display: 'inline-block',
              }}>
                <T en="BEGIN YOUR JOURNEY" hi="अपनी यात्रा शुरू करें" /> →
              </Link>
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ width: 'min(400px, 100%)', aspectRatio: '1', animation: 'rotateSlow 60s linear infinite' }}>
              <SriYantra />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Services — overflow:hidden stops video bleeding into adjacent sections */}
      <section id="services" style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <video
          autoPlay muted loop playsInline preload="metadata"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
        >
          <source src="/videos/services.mp4" type="video/mp4" />
        </video>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,4,14,0.72)', zIndex: 1 }} />
        <div style={{ position: 'relative', zIndex: 2, width: '100%', padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.3em', color: '#8b1a1a', marginBottom: '0.75rem' }}>
                <T en="SERVICES · सेवाएं" hi="सेवाएं · SERVICES" />
              </p>
              <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.6rem,3.5vw,2.5rem)', letterSpacing: '0.08em', color: '#c9a84c', marginBottom: '1rem' }}>
                <T en="The Cosmic Offerings" hi="ब्रह्मांडीय सेवाएं" />
              </h2>
              <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, #8b1a1a, transparent)', margin: '0 auto' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {services.length > 0 ? (
                services.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)
              ) : (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
                  <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', color: '#7a5a18', fontSize: '1rem' }}>
                    <T en="Services are being configured. Please check back soon." hi="सेवाएं विन्यासित की जा रही हैं। कृपया जल्द ही फिर देखें।" />
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Contact — overflow:hidden stops video bleeding into adjacent sections */}
      <section id="contact" style={{ position: 'relative', minHeight: '80vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <video
          autoPlay muted loop playsInline preload="metadata"
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }}
        >
          <source src="/videos/contact.mp4" type="video/mp4" />
        </video>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,4,14,0.75)', zIndex: 1 }} />
        <div style={{ position: 'relative', zIndex: 2, width: '100%', padding: '6rem 2rem' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.3em', color: '#8b1a1a', marginBottom: '0.75rem' }}>
              <T en="CONTACT · संपर्क" hi="संपर्क · CONTACT" />
            </p>
            <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.6rem,3.5vw,2.5rem)', letterSpacing: '0.08em', color: '#c9a84c', marginBottom: '3rem' }}>
              <T en="Reach the Oracle" hi="ओरेकल से जुड़ें" />
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', marginBottom: '3.5rem' }}>
              {[
                { label_en: 'Email', label_hi: 'ईमेल', value: 'kaalvakra@gmail.com', icon: '✉' },
                { label_en: 'WhatsApp', label_hi: 'व्हाट्सएप', value: '+91 99999 99999', icon: '◎' },
                { label_en: 'Session Hours', label_hi: 'सत्र समय', value: '10 AM – 8 PM IST', icon: '◷' },
              ].map(item => (
                <div key={item.label_en} style={{ background: 'rgba(6,4,14,0.6)', border: '1px solid rgba(201,168,76,0.15)', padding: '1.75rem 1.25rem', backdropFilter: 'blur(10px)' }}>
                  <div style={{ fontSize: '1.4rem', color: '#c9a84c', marginBottom: '0.75rem' }}>{item.icon}</div>
                  <p style={{ fontFamily: 'Cinzel', fontSize: '0.6rem', letterSpacing: '0.2em', color: '#8b1a1a', marginBottom: '0.4rem' }}>
                    <T en={item.label_en.toUpperCase()} hi={item.label_hi} />
                  </p>
                  <p style={{ fontFamily: '"IM Fell English"', fontSize: '0.95rem', color: '#d4c9b0' }}>{item.value}</p>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link href="/book" style={{ fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.18em', color: '#06040e', background: '#c9a84c', textDecoration: 'none', padding: '0.85rem 2.25rem', display: 'inline-block', transition: 'opacity 0.3s' }}>
                <T en="BOOK A SESSION" hi="सत्र बुक करें" />
              </Link>
              <Link href="/blogs" style={{ fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.18em', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.5)', textDecoration: 'none', padding: '0.85rem 2.25rem', display: 'inline-block', transition: 'all 0.3s' }}>
                <T en="READ BLOGS" hi="लेख पढ़ें" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Blog Preview */}
      {blogs.length > 0 && (
        <section style={{ padding: '7rem 2rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.3em', color: '#8b1a1a', marginBottom: '0.75rem' }}>
                <T en="FROM THE ARCHIVE · लेखागार से" hi="लेखागार से · FROM THE ARCHIVE" />
              </p>
              <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.5rem,3vw,2.2rem)', letterSpacing: '0.08em', color: '#c9a84c' }}>
                <T en="Ancient Wisdom, Written" hi="लिखित प्राचीन ज्ञान" />
              </h2>
              <div style={{ width: '60px', height: '1px', background: 'linear-gradient(to right, transparent, #8b1a1a, transparent)', margin: '1rem auto 0' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
              {blogs.map(post => (
                <BlogCard key={post.id} post={post} />
              ))}
            </div>
            <div style={{ textAlign: 'center' }}>
              <Link href="/blogs" style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.18em', color: '#c9a84c', textDecoration: 'none', border: '1px solid rgba(201,168,76,0.3)', padding: '0.7rem 2rem', display: 'inline-block', transition: 'all 0.3s' }}>
                <T en="ENTER THE ARCHIVE" hi="लेखागार में प्रवेश करें" /> →
              </Link>
            </div>
          </div>
        </section>
      )}

      <Footer />
    </main>
  )
}
