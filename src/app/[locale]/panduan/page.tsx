import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/Breadcrumb'
import { CtaBand, ctaOutlineLight, ctaPrimary } from '@/components/CtaBand'
import { GuideCard } from '@/components/GuideCard'
import { SectionHeading } from '@/components/SectionHeading'
import { guides, guidesPage } from '@/content/guides'
import { ui } from '@/content/ui'
import { isLocale, localePath, t } from '@/lib/i18n'
import { quoteHref } from '@/lib/quote'
import { pageMetadata } from '@/lib/seo'
import { askLink } from '@/lib/whatsapp'

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return pageMetadata({
    locale,
    path: '/panduan',
    title: t(guidesPage.label, locale),
    description: t(guidesPage.metaDescription, locale),
  })
}

export default async function GuidesPage({ params }: { params: Params }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const g = guidesPage

  return (
    <>
      <Breadcrumb
        label={t(ui.breadcrumb.label, locale)}
        items={[{ label: t(ui.breadcrumb.home, locale), href: localePath(locale, '/') }, { label: t(ui.breadcrumb.guides, locale) }]}
      />
      <section aria-labelledby="guides-title" className="pt-6 pb-16 lg:pb-24">
        <div className="wrap">
          <SectionHeading as="h1" id="guides-title" label={t(g.label, locale)} title={t(g.title, locale)} lead={t(g.lead, locale)} />
          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {guides.map((guide, i) => (
              <article key={guide.slug}>
                <GuideCard guide={guide} locale={locale} headingLevel="h2" priority={i === 0} />
                <p className="mt-3 mb-0 text-[15px] leading-relaxed text-body">{t(guide.excerpt, locale)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CtaBand
        headingId="guides-cta"
        label={t(ui.product.cta.label, locale)}
        title={t(g.cta.title, locale)}
        lead={t(g.cta.lead, locale)}
        actions={
          <>
            <Link href={quoteHref(locale)} className={ctaPrimary}>
              {t(ui.requestQuote, locale)}
            </Link>
            <a href={askLink(locale)} target="_blank" rel="noopener noreferrer" className={ctaOutlineLight}>
              {t(ui.askWhatsApp, locale)}
            </a>
          </>
        }
      />
    </>
  )
}
