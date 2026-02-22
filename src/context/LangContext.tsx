import { createContext, useContext, useState, useCallback, type ReactNode } from 'react'
import { translations, type Lang } from '../data/translations'

type LangContextType = {
  lang: Lang
  t: (typeof translations)[Lang]
  setLang: (l: Lang) => void
}

const LangContext = createContext<LangContextType | null>(null)

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('es')
  const setLang = useCallback((l: Lang) => setLangState(l), [])
  const t = translations[lang]

  return (
    <LangContext.Provider value={{ lang, t, setLang }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}
