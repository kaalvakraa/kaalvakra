'use client'
import { useLanguage } from '@/lib/LanguageContext'

/**
 * Inline translation helper.
 *   <T en="Book a Reading" hi="पढ़ाई बुक करें" />
 * Safe inside server-rendered pages (renders English on first paint, switches on hydration).
 */
export default function T({ en, hi }: { en: string; hi: string }) {
  const { lang } = useLanguage()
  return <>{lang === 'en' ? en : hi}</>
}
