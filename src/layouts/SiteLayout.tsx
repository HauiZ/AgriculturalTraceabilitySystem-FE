import { Layout } from 'antd'
import { Link, Outlet } from 'react-router-dom'
import { useLocale } from '@/i18n/locale-context'
import { supportedLocales } from '@/i18n/locales'
import type { Locale } from '@/i18n/locales'

const languageNames = { vi: 'Tiếng Việt', en: 'English' } satisfies Record<
  Locale,
  string
>

export default function SiteLayout() {
  const { locale, setLocale, copy } = useLocale()

  return (
    <Layout className="site">
      <Layout.Header className="site-header">
        <Link className="site-brand" to="/" aria-label={copy.common.homeLink}>
          VTA
        </Link>
        <select
          className="site-language"
          aria-label={copy.common.language}
          value={locale}
          onChange={(event) => {
            const next = supportedLocales.find(
              (language) => language === event.currentTarget.value,
            )

            if (next) setLocale(next)
          }}
        >
          {supportedLocales.map((language) => (
            <option key={language} value={language} lang={language}>
              {languageNames[language]}
            </option>
          ))}
        </select>
      </Layout.Header>
      <Layout.Content className="site-content">
        <Outlet />
      </Layout.Content>
    </Layout>
  )
}
