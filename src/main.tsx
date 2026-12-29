import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppShell from '@/AppShell'
import LocaleProvider from '@/i18n/LocaleProvider'
import 'antd/dist/reset.css'
import '@/index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <AppShell />
    </LocaleProvider>
  </StrictMode>,
)
