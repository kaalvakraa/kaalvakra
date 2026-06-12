'use client'
import { useState } from 'react'
import type { Service } from '@/lib/types'
import { useLanguage } from '@/lib/LanguageContext'
import Link from 'next/link'

interface Props {
  service: Service
  selected?: boolean
  onSelect?: (service: Service) => void
  index?: number
}

const ICONS = ['♈', '♉', '♊', '♋', '♌', '♍']

export default function ServiceCard({ service, selected, onSelect, index = 0 }: Props) {
  const { lang } = useLanguage()
  const [hovered, setHovered] = useState(false)

  const name = lang === 'en' ? service.name_en : service.name_hi
  const desc = lang === 'en' ? service.description_en : service.description_hi
  const priceINR = (service.price_inr / 100).toLocaleString('en-IN')
  const priceUSD = (service.price_usd / 100).toFixed(0)

  const cardStyle: React.CSSProperties = {
    position: 'relative',
    background: 'rgba(6,4,14,0.75)',
    border: selected ? '1px solid #c9a84c' : hovered ? '1px solid rgba(201,168,76,0.4)' : '1px solid rgba(201,168,76,0.15)',
    backdropFilter: 'blur(10px)',
    padding: '1.75rem',
    cursor: onSelect ? 'pointer' : 'default',
    transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
    transition: 'all 0.3s ease',
    boxShadow: hovered ? '0 12px 30px rgba(0,0,0,0.5), 0 0 20px rgba(201,168,76,0.08)' : 'none',
  }

  const content = (
    <div
      style={cardStyle}
      data-testid={`service-card-${service.slug}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect?.(service)}
    >
      {/* Left accent bar on hover */}
      <div style={{
        position: 'absolute', top: 0, left: 0, width: '3px', height: hovered ? '100%' : '0',
        background: 'linear-gradient(to bottom, transparent, #c9a84c, transparent)',
        transition: 'height 0.3s ease',
      }} />

      {/* Selected indicator */}
      {selected && (
        <div style={{
          position: 'absolute', top: '1rem', right: '1rem',
          color: '#c9a84c', fontSize: '1.1rem', fontFamily: 'serif',
        }}>✦</div>
      )}

      {/* Number + icon */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.65rem', letterSpacing: '0.15em', color: '#8b1a1a' }}>
          {String(index + 1).padStart(2, '0')}
        </span>
        <span style={{ fontSize: '1.25rem', opacity: 0.7 }}>{ICONS[index % ICONS.length]}</span>
      </div>

      {/* Name */}
      <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', letterSpacing: '0.08em', color: '#f0ece4', marginBottom: '0.5rem', lineHeight: 1.3 }}>
        {name}
      </h3>

      {/* Description */}
      <p style={{ fontFamily: '"IM Fell English", serif', fontSize: '0.88rem', color: '#d4c9b0', lineHeight: 1.6, marginBottom: '1.25rem', minHeight: '3rem' }}>
        {desc}
      </p>

      {/* Duration */}
      <p style={{ fontFamily: 'Cinzel', fontSize: '0.65rem', letterSpacing: '0.12em', color: '#7a5a18', marginBottom: '0.75rem' }}>
        {service.duration_mins} {lang === 'en' ? 'MIN SESSION' : 'मिनट सत्र'}
      </p>

      {/* Price */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: '#c9a84c' }}>₹{priceINR}</span>
          <span style={{ fontFamily: 'Cinzel, serif', fontSize: '0.75rem', color: '#7a5a18', marginLeft: '0.5rem' }}>${priceUSD}</span>
        </div>
        {!onSelect && (
          <Link
            href={`/book?service=${service.slug}`}
            style={{
              fontFamily: 'Cinzel, serif', fontSize: '0.68rem', letterSpacing: '0.12em',
              color: '#c9a84c', textDecoration: 'none',
              border: '1px solid rgba(201,168,76,0.4)', padding: '0.35rem 0.9rem',
              transition: 'all 0.3s ease',
            }}
          >{lang === 'en' ? 'BOOK NOW' : 'अभी बुक करें'}</Link>
        )}
      </div>
    </div>
  )

  return content
}
