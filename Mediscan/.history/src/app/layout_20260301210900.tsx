import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import AIChatBot from '@/components/AIChatBot'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'mediScan - Your Personal Healthcare Assistant',
  description: 'Connect with doctors, monitor your health, and get AI-powered healthcare assistance with ethical, patient-first care.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        <AIChatBot />
      </body>
    </html>
  )
}