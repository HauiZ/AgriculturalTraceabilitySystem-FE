import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { LocaleContext } from './locale-context'
import { defaultLocale, messages, supportedLocales } from './locales'
import type { Locale } from './locales'

const storageKey = 'vta.locale'

function readLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(storageKey)
    return supportedLocales.find((locale) => locale === saved) ?? defaultLocale
  } catch {
    return defaultLocale
  }
}

export default function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState(readLocale)
  const copy = messages[locale]

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = copy.common.siteTitle

    try {
      window.localStorage.setItem(storageKey, locale)
    } catch {
      // The selected language remains available for the current visit.
    }
  }, [locale, copy.common.siteTitle])

  return (
    <LocaleContext.Provider value={{ locale, setLocale, copy }}>
      {children}
    </LocaleContext.Provider>
  )
}
