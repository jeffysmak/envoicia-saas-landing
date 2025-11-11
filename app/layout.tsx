import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'
import TanstackClientProvider from '@/components/providers/tanstack-client-provider'
import ClerkClientProvider from '@/components/providers/clerk-client-provider'

const geistSans = localFont({
  src: './fonts/GeistVF.woff',
  variable: '--font-geist-sans',
  weight: '100 900',
})
const geistMono = localFont({
  src: './fonts/GeistMonoVF.woff',
  variable: '--font-geist-mono',
  weight: '100 900',
})

export const metadata: Metadata = {
  title: 'Envoicia - Smart Invoicing & Billing Platform',
  description: 'Professional invoicing and billing platform for modern businesses. Create invoices, track payments, and manage your billing workflow seamlessly. Available on web and mobile.',
  keywords: ['invoicing', 'billing', 'payments', 'business', 'saas', 'financial management'],
  authors: [{ name: 'Envoicia' }],
  openGraph: {
    title: 'Envoicia - Smart Invoicing & Billing Platform',
    description: 'Professional invoicing and billing platform for modern businesses. Start your free trial today.',
    type: 'website',
    locale: 'en_US',
    url: 'https://envoicia.com',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Envoicia - Smart Invoicing & Billing Platform',
    description: 'Professional invoicing and billing platform for modern businesses. Start your free trial today.',
    creator: '@envoicia',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ClerkClientProvider>
          <TanstackClientProvider>{children}</TanstackClientProvider>
        </ClerkClientProvider>
      </body>
    </html>
  )
}
