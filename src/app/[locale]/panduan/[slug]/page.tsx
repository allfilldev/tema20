import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/Breadcrumb'
import { CtaBand, ctaOutlineLight, ctaPrimary } from '@/components/CtaBand'
import { GuideCard } from '@/components/GuideCard'
import { JsonLd } from '@/components/JsonLd'
import { getGuide, guides, guidesPage } from '@/content/guides'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { isLocale, localePath, locales, t } from '@/lib/i18n'
import { quoteHref } from '@/lib/quote'
import { absoluteUrl, pageMetadata } from '@/lib/seo'
import { askLink } from '@/lib/whatsapp'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) => guides.map((g) => ({ locale, slug: g.slug })))
}

type Params = Promise<{ locale: string; slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  const guide = getGuide(slug)
  if (!guide || !isLocale(locale)) return {}
  return pageMetadata({
    locale,
    path: `/panduan/${slug}`,
    title: t(guide.title, locale),
    description: t(guide.excerpt, locale),
    type: 'article',
  })
}

export default async function GuidePage({ params }: { params: Params }) {
  const { locale, slug } = await params
  const guide = getGuide(slug)
  if (!guide || !isLocale(locale)) notFound()

  const title = t(guide.title, locale)
  const others = guides.filter((g) => g.slug !== guide.slug).slice(0, 2)
  const g = guidesPage

  return (
    <>
      <Breadcrumb
        label={t(ui.breadcrumb.label, locale)}
        items={[
          { label: t(ui.breadcrumb.home, locale), href: localePath(locale, '/') },
          { label: t(ui.breadcrumb.guides, locale), href: localePath(locale, '/panduan') },
          { label: title },
        ]}
      />
      <article aria-labelledby="article-title" className="pt-6 pb-16 lg:pb-24">
        <header className="wrap max-w-[824px]">
          <p className="eyebrow mb-4 text-accent-text">
            {t(guide.category, locale)} · {t(g.readTime, locale).replace('{n}', String(guide.readMinutes))}
          </p>
          <h1 id="article-title" className="m-0 font-display text-[clamp(34px,4.4vw,52px)] leading-[1.08] font-semibold tracking-[-0.02em]">
            {title}
          </h1>
          <p className="mt-5 mb-0 text-lg leading-relaxed text-body">{t(guide.excerpt, locale)}</p>
        </header>
        <div className="wrap mt-10 max-w-[1080px]">
          <Image
            src={guide.image}
            alt={t(guide.alt, locale)}
            width={1200}
            height={675}
            priority
            fetchPriority="high"
            sizes="(min-width: 1080px) 1016px, 100vw"
            className="block h-auto w-full rounded-[var(--radius-card)] object-cover"
          />
        </div>
        <div className="wrap mt-12 max-w-[824px]">
          {guide.body.map((block, i) =>
            block.type === 'h2' ? (
              <h2 key={i} className="mt-10 mb-3 font-display text-[26px] leading-tight font-semibold">
                {t(block.text, locale)}
              </h2>
            ) : (
              <p key={i} className="mt-0 mb-5 text-[17px] leading-[1.75] text-body">
                {t(block.text, locale)}
              </p>
            ),
          )}
        </div>
      </article>

      <section aria-labelledby="more-title" className="bg-surface py-16 lg:py-24">
        <div className="wrap">
          <h2 id="more-title" className="h2-display">
            {t(g.more, locale)}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((o) => (
              <GuideCard key={o.slug} guide={o} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        headingId="article-cta"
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

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: title,
          description: t(guide.excerpt, locale),
          image: absoluteUrl(guide.image),
          inLanguage: locale,
          mainEntityOfPage: absoluteUrl(localePath(locale, `/panduan/${guide.slug}`)),
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@type': 'Organization', name: site.name },
        }}
      />
    </>
  )
}
