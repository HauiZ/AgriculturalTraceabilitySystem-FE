import { QueryClientProvider } from '@tanstack/react-query'
import { App, ConfigProvider } from 'antd'
import { RouterProvider } from 'react-router-dom'
import { useLocale } from '@/i18n/locale-context'
import { antdLocales } from '@/i18n/locales'
import { queryClient } from '@/lib/api/query-client'
import { router } from '@/router'
import { appTheme } from '@/theme/antd'

export default function AppShell() {
  const { locale } = useLocale()

  return (
    <ConfigProvider locale={antdLocales[locale]} theme={appTheme}>
      <App>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </App>
    </ConfigProvider>
  )
}
