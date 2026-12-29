import { createContext, useContext } from 'react'
import type { Locale, messages } from './locales'

type LocaleContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  copy: (typeof messages)[Locale]
}

export const LocaleContext = createContext<LocaleContextValue | null>(null)

export function useLocale() {
  const context = useContext(LocaleContext)

  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }

  return context
}
