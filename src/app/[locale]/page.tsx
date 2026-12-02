import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/JsonLd'
import { RevealObserver } from '@/components/RevealObserver'
import { faq } from '@/content/faq'
import { site } from '@/content/site'
import { isLocale, t } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'
import { Hero } from '@/sections/home/Hero'
import { Catalog } from '@/sections/home/Catalog'
import { Services } from '@/sections/home/Services'
import { OrderFlow } from '@/sections/home/OrderFlow'
import { Quality } from '@/sections/home/Quality'
import { Packaging } from '@/sections/home/Packaging'
import { Guides } from '@/sections/home/Guides'
import { Faq } from '@/sections/home/Faq'
import { Office } from '@/sections/home/Office'
import { Quote } from '@/sections/home/Quote'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return pageMetadata({ locale, path: '/', description: t(site.description, locale) })
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <>
      <Hero locale={locale} />
      <Catalog locale={locale} />
      <Services locale={locale} />
      <OrderFlow locale={locale} />
      <Quality locale={locale} />
      <Packaging locale={locale} />
      <Guides locale={locale} />
      <Faq locale={locale} />
      <Office locale={locale} />
      <Quote locale={locale} />
      <RevealObserver />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          inLanguage: locale,
          mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: t(f.q, locale),
            acceptedAnswer: { '@type': 'Answer', text: t(f.a, locale) },
          })),
        }}
      />
    </>
  )
}
