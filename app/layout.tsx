import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Testmate Studio — Self-Healing Playwright Tests',
  description: 'AI destekli Playwright locator onarım sistemi. Kırılan testleri otomatik düzelt, CI/CD pipeline\'ınızı kararlı tutun.',
  keywords: ['playwright', 'self-healing', 'test automation', 'QA', 'locator', 'AI testing'],
  openGraph: {
    title: 'Testmate Studio',
    description: 'Kırılan Playwright testleri AI ile otomatik onarır.',
    url: 'https://testmatestudio.online',
    siteName: 'Testmate Studio',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  )
}
