import { Typography } from 'antd'
import { useLocale } from '@/i18n/locale-context'

export default function Home() {
  const { copy } = useLocale()

  return (
    <main className="home">
      <Typography.Title>{copy.home.title}</Typography.Title>
      <Typography.Paragraph>{copy.home.description}</Typography.Paragraph>
    </main>
  )
}
