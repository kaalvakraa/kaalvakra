'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import type { Lang } from './types'

interface LanguageContextType {
  lang: Lang
  toggle: () => void
  t: (en: string, hi: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  toggle: () => {},
  t: (en) => en,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  useEffect(() => {
    const stored = localStorage.getItem('kv_lang') as Lang | null
    if (stored === 'en' || stored === 'hi') setLang(stored)
  }, [])

  const toggle = () => {
    setLang((prev) => {
      const next = prev === 'en' ? 'hi' : 'en'
      localStorage.setItem('kv_lang', next)
      return next
    })
  }

  const t = (en: string, hi: string) => (lang === 'en' ? en : hi)

  return (
    <LanguageContext.Provider value={{ lang, toggle, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
