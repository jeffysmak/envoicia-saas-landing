import { Hero } from '@/components/landing/Hero'
import { Features } from '@/components/landing/Features'
import { Pricing } from '@/components/landing/Pricing'
import { Footer } from '@/components/landing/Footer'

export const metadata = {
  title: 'Envoicia - Smart Invoicing & Billing Platform',
  description: 'Professional invoicing and billing platform for modern businesses. Create invoices, track payments, and manage your billing workflow seamlessly. Available on web and mobile.',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Envoicia',
  description: 'Professional invoicing and billing platform for modern businesses',
  url: 'https://envoicia.com',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web, iOS, Android',
  offers: [
    {
      '@type': 'Offer',
      name: 'Starter',
      price: '0',
      priceCurrency: 'USD'
    },
    {
      '@type': 'Offer',
      name: 'Professional',
      price: '19',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '19',
        priceCurrency: 'USD',
        billingDuration: 'P1M'
      }
    },
    {
      '@type': 'Offer',
      name: 'Enterprise',
      price: '49',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        price: '49',
        priceCurrency: 'USD',
        billingDuration: 'P1M'
      }
    }
  ]
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <main className="min-h-screen">
        <Hero />
        <Features />
        <Pricing />
        <Footer />
      </main>
    </>
  )
}
