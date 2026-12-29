import enUS from 'antd/locale/en_US'
import viVN from 'antd/locale/vi_VN'
import { common as enCommon } from './locales/en/common'
import { home as enHome } from './locales/en/pages/home'
import { common as viCommon } from './locales/vi/common'
import { home as viHome } from './locales/vi/pages/home'

export const supportedLocales = ['vi', 'en'] as const
export type Locale = (typeof supportedLocales)[number]

export const defaultLocale: Locale = 'vi'

export const messages = {
  vi: { common: viCommon, home: viHome },
  en: { common: enCommon, home: enHome },
} satisfies Record<Locale, { common: typeof viCommon; home: typeof viHome }>

export const antdLocales = { vi: viVN, en: enUS } satisfies Record<
  Locale,
  typeof viVN
>
