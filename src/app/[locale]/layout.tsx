import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'
import '../globals.css'
import { fontVariables } from '@/fonts'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { JsonLd } from '@/components/JsonLd'
import { ShowcaseCTA } from '@/components/ShowcaseCTA'
import { isLocale, localePath, locales, t, type Locale } from '@/lib/i18n'
import { absoluteUrl } from '@/lib/seo'
import { site } from '@/content/site'
import { ui } from '@/content/ui'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const l = (isLocale(locale) ? locale : 'id') as Locale
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name}: ${t(site.tagline, l)}`, template: `%s | ${site.name}` },
    description: t(site.description, l),
    applicationName: site.name,
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/icon.svg', type: 'image/svg+xml' },
      ],
      apple: '/apple-icon.png',
    },
    formatDetection: { telephone: false, email: false, address: false },
  }
}

function organizationJsonLd(locale: Locale) {
  const c = site.contact
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    url: absoluteUrl(localePath(locale, '/')),
    logo: absoluteUrl('/icon.svg'),
    description: t(site.description, locale),
    email: c.email,
    telephone: `+${c.whatsapp}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: c.addressParts.street,
      addressLocality: c.addressParts.locality,
      addressRegion: c.addressParts.region,
      addressCountry: c.addressParts.country,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: `+${c.whatsapp}`,
      email: c.email,
      availableLanguage: ['Indonesian', 'English'],
    },
    sameAs: [c.instagramUrl],
  }
}

export const viewport: Viewport = {
  themeColor: '#0F1114',
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <a
          href="#konten"
          className="sr-only z-[60] rounded-[var(--radius-btn)] bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          {t(ui.skipToContent, locale)}
        </a>
        <Header locale={locale} />
        <main id="konten">{children}</main>
        <Footer locale={locale} />
        <ShowcaseCTA locale={locale} />
        <JsonLd data={organizationJsonLd(locale)} />
      </body>
    </html>
  )
}
