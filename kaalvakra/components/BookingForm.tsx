'use client'
import { useState, useEffect, useRef } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useSession } from 'next-auth/react'
import type { Service } from '@/lib/types'
import ServiceCard from './ServiceCard'
import AuthGuard from './AuthGuard'
import { useLanguage } from '@/lib/LanguageContext'

const bookingSchema = z.object({
  fullName: z.string().min(2).max(100),
  phone: z.string().regex(/^\+?[0-9]{7,15}$/, 'Enter a valid phone number'),
  dob: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a valid date'),
  tob: z.string().optional(),
  pob: z.string().min(2).max(200),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a valid date'),
  preferredSlot: z.enum(['10-12', '12-14', '14-16', '16-18', '18-20']),
  partnerName: z.string().max(100).optional(),
  partnerDob: z.string().optional(),
  partnerTob: z.string().optional(),
  partnerPob: z.string().max(200).optional(),
  specialQuestions: z.string().max(1000).optional(),
})

type BookingFormData = z.infer<typeof bookingSchema>

type Step = 1 | 2 | 3

interface Props {
  services: Service[]
  defaultServiceSlug?: string
}

const SLOTS = [
  { value: '10-12', label_en: '10:00 AM – 12:00 PM IST', label_hi: 'सुबह 10:00 – दोपहर 12:00 IST' },
  { value: '12-14', label_en: '12:00 PM – 2:00 PM IST', label_hi: 'दोपहर 12:00 – दोपहर 2:00 IST' },
  { value: '14-16', label_en: '2:00 PM – 4:00 PM IST', label_hi: 'दोपहर 2:00 – शाम 4:00 IST' },
  { value: '16-18', label_en: '4:00 PM – 6:00 PM IST', label_hi: 'शाम 4:00 – शाम 6:00 IST' },
  { value: '18-20', label_en: '6:00 PM – 8:00 PM IST', label_hi: 'शाम 6:00 – रात 8:00 IST' },
]

const inputStyle: React.CSSProperties = {
  width: '100%', background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(201,168,76,0.2)', color: '#f0ece4',
  padding: '0.65rem 0.9rem', fontFamily: '"IM Fell English", serif', fontSize: '0.9rem',
  outline: 'none', transition: 'border-color 0.3s',
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.18em',
  color: '#7a5a18', display: 'block', marginBottom: '0.4rem',
}

export default function BookingForm({ services, defaultServiceSlug }: Props) {
  const { data: session } = useSession()
  const { lang, t } = useLanguage()
  const [step, setStep] = useState<Step>(1)
  const [selected, setSelected] = useState<Service | null>(null)
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)

  const { register, handleSubmit, formState: { errors } } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { fullName: session?.user?.name || '' },
  })

  const needsPartner = selected?.slug === 'marriage-compatibility' || selected?.slug === 'horoscope-matching'

  // Pre-select from URL param
  useEffect(() => {
    if (defaultServiceSlug) {
      const s = services.find(sv => sv.slug === defaultServiceSlug)
      if (s) setSelected(s)
    }
  }, [defaultServiceSlug, services])

  // Scroll to top of form on step change
  useEffect(() => {
    if (containerRef.current) {
      const top = containerRef.current.getBoundingClientRect().top + window.scrollY - 80
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [step])

  const today = new Date().toISOString().split('T')[0]

  const createBookingRecord = async (
    data: BookingFormData,
    paymentMethod: 'razorpay' | 'stripe',
    razorpayOrderId?: string,
  ) => {
    const res = await fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        serviceId: selected!.id,
        fullName: data.fullName,
        phone: data.phone,
        dob: data.dob,
        tob: data.tob,
        pob: data.pob,
        preferredDate: data.preferredDate,
        preferredSlot: data.preferredSlot,
        partnerName: data.partnerName,
        partnerDob: data.partnerDob,
        partnerTob: data.partnerTob,
        partnerPob: data.partnerPob,
        specialQuestions: data.specialQuestions,
        paymentMethod,
        currency,
        razorpayOrderId,
      }),
    })
    if (!res.ok) throw new Error('Failed to create booking')
    return res.json()
  }

  const handleRazorpay = async (data: BookingFormData) => {
    setLoading(true)
    setError('')
    try {
      // 1. Create Razorpay order
      const orderRes = await fetch('/api/payment/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceId: selected!.id }),
      })
      if (!orderRes.ok) throw new Error('Order creation failed')
      const { orderId, amount, keyId } = await orderRes.json()

      // 2. Create pending booking (link to order id so webhook can resolve it)
      const { id: bId } = await createBookingRecord(data, 'razorpay', orderId)

      // 3. Load Razorpay checkout
      await new Promise<void>((resolve, reject) => {
        if ((window as unknown as { Razorpay?: unknown }).Razorpay) { resolve(); return }
        const script = document.createElement('script')
        script.src = 'https://checkout.razorpay.com/v1/checkout.js'
        script.onload = () => resolve()
        script.onerror = () => reject(new Error('Razorpay failed to load'))
        document.body.appendChild(script)
      })

      // 4. Open modal
      const options = {
        key: keyId,
        amount,
        currency: 'INR',
        order_id: orderId,
        name: 'KaalVakra',
        description: selected!.name_en,
        theme: { color: '#c9a84c' },
        handler: async (response: { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string }) => {
          // 5. Verify + confirm booking
          const verifyRes = await fetch('/api/payment/razorpay/verify', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ ...response, bookingId: bId }),
          })
          if (verifyRes.ok) {
            window.location.href = '/dashboard?booking=success'
          } else {
            setError(t('Payment verification failed. Please contact support.', 'भुगतान सत्यापन विफल। कृपया सहायता से संपर्क करें।'))
          }
        },
      }
      const rzp = new (window as unknown as { Razorpay: new (opts: typeof options) => { open: () => void } }).Razorpay(options)
      rzp.open()
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : t('Something went wrong', 'कुछ गलत हो गया'))
    } finally {
      setLoading(false)
    }
  }

  const handleStripe = async (data: BookingFormData) => {
    setLoading(true)
    setError('')
    try {
      const { id: bId } = await createBookingRecord(data, 'stripe')
      const sessionRes = await fetch('/api/payment/stripe/create-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ serviceId: selected!.id, bookingId: bId }),
      })
      if (!sessionRes.ok) throw new Error('Stripe session creation failed')
      const { sessionUrl } = await sessionRes.json()
      window.location.href = sessionUrl
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : t('Something went wrong', 'कुछ गलत हो गया'))
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = (data: BookingFormData) => {
    if (currency === 'INR') {
      handleRazorpay(data)
    } else {
      handleStripe(data)
    }
  }

  const SectionHeading = ({ en, hi }: { en: string; hi: string }) => (
    <div style={{ marginBottom: '2rem' }}>
      <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.25em', color: '#8b1a1a', marginBottom: '0.5rem' }}>
        {t('STEP', 'चरण')} {step} {t('OF 3', 'का 3')}
      </p>
      <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.4rem', letterSpacing: '0.08em', color: '#c9a84c' }}>
        {lang === 'en' ? en : hi}
      </h2>
      <div style={{ width: '40px', height: '1px', background: '#8b1a1a', marginTop: '0.75rem' }} />
    </div>
  )

  return (
    <AuthGuard callbackUrl="/book">
      <div ref={containerRef} style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem' }}>
        {/* Step indicator */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '3rem' }}>
          {[1, 2, 3].map((s) => (
            <div key={s} style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
            }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: s <= step ? '#c9a84c' : 'transparent',
                border: `1px solid ${s <= step ? '#c9a84c' : 'rgba(201,168,76,0.2)'}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Cinzel', fontSize: '0.7rem', color: s <= step ? '#06040e' : '#7a5a18',
                transition: 'all 0.3s',
              }}>{s}</div>
              {s < 3 && <div style={{ width: '40px', height: '1px', background: s < step ? '#c9a84c' : 'rgba(201,168,76,0.15)' }} />}
            </div>
          ))}
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div data-testid="step-service">
            <SectionHeading en="Select Your Reading" hi="अपनी पढ़ाई चुनें" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
              {services.map((s, i) => (
                <ServiceCard key={s.id} service={s} index={i} selected={selected?.id === s.id} onSelect={setSelected} />
              ))}
            </div>
            <div style={{ textAlign: 'right' }}>
              <button
                data-testid="step1-next"
                disabled={!selected}
                onClick={() => setStep(2)}
                style={{
                  fontFamily: 'Cinzel, serif', fontSize: '0.75rem', letterSpacing: '0.15em',
                  color: selected ? '#06040e' : '#555', background: selected ? '#c9a84c' : 'rgba(201,168,76,0.2)',
                  border: 'none', padding: '0.85rem 2.5rem', cursor: selected ? 'pointer' : 'not-allowed',
                  transition: 'all 0.3s',
                }}
              >{t('CONTINUE', 'जारी रखें')} →</button>
            </div>
          </div>
        )}

        {/* Step 2: Birth Details — using <div> not <form> so Enter key cannot submit + reload */}
        {step === 2 && (
          <div data-testid="step-details">
            <SectionHeading en="Your Birth Details" hi="आपका जन्म विवरण" />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              {/* Full Name */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>{t('FULL NAME', 'पूरा नाम')} *</label>
                <input {...register('fullName')} data-testid="input-fullname" style={inputStyle} placeholder={t('As per birth records', 'जन्म रिकॉर्ड के अनुसार')} />
                {errors.fullName && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.fullName.message}</p>}
              </div>

              {/* Email (read-only) */}
              <div>
                <label style={labelStyle}>{t('EMAIL', 'ईमेल')}</label>
                <input value={session?.user?.email || ''} readOnly style={{ ...inputStyle, opacity: 0.6, cursor: 'not-allowed' }} />
              </div>

              {/* Phone */}
              <div>
                <label style={labelStyle}>{t('PHONE / WHATSAPP', 'फोन / व्हाट्सएप')} *</label>
                <input {...register('phone')} data-testid="input-phone" style={inputStyle} placeholder="+91 9999999999" />
                {errors.phone && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.phone.message}</p>}
              </div>

              {/* DOB */}
              <div>
                <label style={labelStyle}>{t('DATE OF BIRTH', 'जन्म तिथि')} *</label>
                <input {...register('dob')} type="date" data-testid="input-dob" style={inputStyle} max={today} />
                {errors.dob && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.dob.message}</p>}
              </div>

              {/* TOB */}
              <div>
                <label style={labelStyle}>{t('TIME OF BIRTH', 'जन्म समय')} <span style={{ color: '#555' }}>({t('approximate is fine', 'अनुमानित ठीक है')})</span></label>
                <input {...register('tob')} type="time" style={inputStyle} />
              </div>

              {/* POB */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>{t('PLACE OF BIRTH', 'जन्म स्थान')} *</label>
                <input {...register('pob')} data-testid="input-pob" style={inputStyle} placeholder={t('City, State, Country', 'शहर, राज्य, देश')} />
                {errors.pob && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.pob.message}</p>}
              </div>

              {/* Partner fields (conditional) */}
              {needsPartner && (
                <>
                  <div style={{ gridColumn: '1 / -1', height: '1px', background: 'rgba(201,168,76,0.1)', margin: '0.5rem 0' }} />
                  <div style={{ gridColumn: '1 / -1' }}>
                    <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.2em', color: '#8b1a1a', marginBottom: '1rem' }}>
                      {t('PARTNER DETAILS', 'साथी का विवरण')}
                    </p>
                  </div>
                  <div>
                    <label style={labelStyle}>{t('PARTNER NAME', 'साथी का नाम')}</label>
                    <input {...register('partnerName')} style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>{t('PARTNER DATE OF BIRTH', 'साथी की जन्म तिथि')}</label>
                    <input {...register('partnerDob')} type="date" style={inputStyle} max={today} />
                  </div>
                  <div>
                    <label style={labelStyle}>{t('PARTNER TIME OF BIRTH', 'साथी का जन्म समय')}</label>
                    <input {...register('partnerTob')} type="time" style={inputStyle} />
                  </div>
                  <div>
                    <label style={labelStyle}>{t('PARTNER PLACE OF BIRTH', 'साथी का जन्म स्थान')}</label>
                    <input {...register('partnerPob')} style={inputStyle} />
                  </div>
                </>
              )}

              {/* Preferred Date */}
              <div>
                <label style={labelStyle}>{t('PREFERRED SESSION DATE', 'पसंदीदा सत्र तिथि')} *</label>
                <input {...register('preferredDate')} type="date" data-testid="input-preferred-date" style={inputStyle} min={today} />
                {errors.preferredDate && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{errors.preferredDate.message}</p>}
              </div>

              {/* Preferred Slot */}
              <div>
                <label style={labelStyle}>{t('PREFERRED TIME SLOT', 'पसंदीदा समय स्लॉट')} *</label>
                <select {...register('preferredSlot')} data-testid="input-slot" style={{ ...inputStyle, appearance: 'none' }}>
                  <option value="">{t('Select a slot', 'एक स्लॉट चुनें')}</option>
                  {SLOTS.map(slot => (
                    <option key={slot.value} value={slot.value}>{lang === 'en' ? slot.label_en : slot.label_hi}</option>
                  ))}
                </select>
                {errors.preferredSlot && <p style={{ color: '#c0392b', fontSize: '0.75rem', marginTop: '0.25rem' }}>{t('Please select a slot', 'कृपया एक स्लॉट चुनें')}</p>}
              </div>

              {/* Special Questions */}
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>{t('SPECIFIC QUESTIONS (optional)', 'विशिष्ट प्रश्न (वैकल्पिक)')}</label>
                <textarea {...register('specialQuestions')} rows={3} style={{ ...inputStyle, resize: 'vertical', minHeight: '80px' }}
                  placeholder={t("Any specific questions or concerns you'd like addressed in the reading...", 'कोई भी विशिष्ट प्रश्न या चिंताएं जिन्हें आप पढ़ाई में संबोधित करवाना चाहते हैं...')} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
              <button onClick={() => setStep(1)}
                style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', color: '#d4c9b0', background: 'transparent', border: '1px solid rgba(212,201,176,0.2)', padding: '0.75rem 1.75rem', cursor: 'pointer' }}>
                ← {t('BACK', 'वापस')}
              </button>
              <button
                data-testid="step2-next"
                onClick={handleSubmit(() => setStep(3))}
                style={{ fontFamily: 'Cinzel', fontSize: '0.75rem', letterSpacing: '0.15em', color: '#06040e', background: '#c9a84c', border: 'none', padding: '0.85rem 2.5rem', cursor: 'pointer' }}>
                {t('CONTINUE', 'जारी रखें')} →
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div data-testid="step-payment">
            <SectionHeading en="Complete Your Booking" hi="बुकिंग पूरी करें" />

            {/* Order summary */}
            <div style={{ background: 'rgba(6,4,14,0.75)', border: '1px solid rgba(201,168,76,0.2)', padding: '1.5rem', marginBottom: '2rem' }}>
              <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.2em', color: '#8b1a1a', marginBottom: '0.75rem' }}>{t('ORDER SUMMARY', 'आदेश सारांश')}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <p style={{ fontFamily: 'Cinzel', fontSize: '0.9rem', color: '#f0ece4' }}>{lang === 'en' ? selected?.name_en : selected?.name_hi}</p>
                  <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.1em', color: '#7a5a18', marginTop: '0.25rem' }}>{selected?.duration_mins} {t('MIN SESSION', 'मिनट सत्र')}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p style={{ fontFamily: 'Cinzel', fontSize: '1.2rem', color: '#c9a84c' }}>
                    {currency === 'INR' ? `₹${((selected?.price_inr || 0) / 100).toLocaleString('en-IN')}` : `$${((selected?.price_usd || 0) / 100).toFixed(0)}`}
                  </p>
                </div>
              </div>
            </div>

            {/* Currency toggle */}
            <div style={{ display: 'flex', gap: '0', marginBottom: '2rem', width: 'fit-content' }}>
              {(['INR', 'USD'] as const).map(c => (
                <button key={c} onClick={() => setCurrency(c)}
                  style={{
                    fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em',
                    padding: '0.6rem 1.5rem', cursor: 'pointer', border: '1px solid rgba(201,168,76,0.3)',
                    background: currency === c ? '#c9a84c' : 'transparent',
                    color: currency === c ? '#06040e' : '#d4c9b0', transition: 'all 0.3s',
                  }}>{c === 'INR' ? '₹ INR' : '$ USD'}</button>
              ))}
            </div>

            {error && (
              <div data-testid="payment-error" style={{ background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.3)', padding: '1rem', marginBottom: '1.5rem', color: '#c0392b', fontFamily: '"IM Fell English"', fontSize: '0.9rem' }}>
                {error}
              </div>
            )}

            {/* Payment button */}
            <button
              data-testid="pay-btn"
              onClick={handleSubmit(onSubmit)}
              disabled={loading}
              style={{
                width: '100%', fontFamily: 'Cinzel', fontSize: '0.85rem', letterSpacing: '0.2em',
                color: '#06040e', background: loading ? 'rgba(201,168,76,0.5)' : '#c9a84c',
                border: 'none', padding: '1.1rem 2rem', cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s', marginBottom: '1.5rem',
              }}
            >
              {loading
                ? t('PROCESSING...', 'प्रक्रिया हो रही है...')
                : currency === 'INR'
                  ? t('PAY WITH RAZORPAY →', 'रेज़रपे से भुगतान करें →')
                  : t('PAY WITH STRIPE →', 'स्ट्राइप से भुगतान करें →')}
            </button>

            {/* Trust signals */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
              {[
                ['🔒', t('Secure payment via ', 'सुरक्षित भुगतान — ') + (currency === 'INR' ? 'Razorpay' : 'Stripe')],
                ['📋', t('Birth data is confidential and never shared', 'जन्म डेटा गोपनीय है और साझा नहीं किया जाता')],
                ['✅', t('Booking confirmed within 24 hours via email', 'बुकिंग की पुष्टि 24 घंटे के भीतर ईमेल द्वारा')],
                ['↩', t('Full refund if cancelled 48 hours before session', 'सत्र से 48 घंटे पहले रद्द करने पर पूर्ण धनवापसी')],
              ].map(([icon, text]) => (
                <div key={text} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                  <span style={{ fontSize: '0.85rem', flexShrink: 0 }}>{icon}</span>
                  <p style={{ fontFamily: '"IM Fell English"', fontStyle: 'italic', fontSize: '0.78rem', color: '#8b8b8b', lineHeight: 1.5 }}>{text}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem' }}>
              <button onClick={() => setStep(2)}
                style={{ fontFamily: 'Cinzel', fontSize: '0.72rem', letterSpacing: '0.15em', color: '#d4c9b0', background: 'transparent', border: '1px solid rgba(212,201,176,0.2)', padding: '0.75rem 1.75rem', cursor: 'pointer' }}>
                ← {t('BACK', 'वापस')}
              </button>
            </div>
          </div>
        )}
      </div>
    </AuthGuard>
  )
}
