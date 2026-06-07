import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'AI News Claude — ข่าว AI สรุปโดย Claude',
    template: '%s | AI News Claude',
  },
  description: 'รวบรวมและสรุปข่าวสาร AI จากทั่วโลกเป็นภาษาไทย โดย Claude AI — ติดตามความเคลื่อนไหวล่าสุดจาก Anthropic, OpenAI, Google, Meta และอื่นๆ',
  keywords: ['AI news', 'ข่าว AI', 'Claude', 'GPT', 'Gemini', 'AI ไทย', 'machine learning'],
  authors: [{ name: 'AI News Claude Team' }],
  openGraph: {
    type: 'website',
    locale: 'th_TH',
    siteName: 'AI News Claude',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th">
      <body className={`${inter.className} min-h-screen bg-white text-gray-900 antialiased`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
