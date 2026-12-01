import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/Breadcrumb'
import { CatalogTabsSynced } from '@/components/CatalogTabsSynced'
import { CtaBand, ctaOutlineLight, ctaPrimary } from '@/components/CtaBand'
import { ProductCard } from '@/components/ProductCard'
import { SectionHeading } from '@/components/SectionHeading'
import { catalogPage, categories } from '@/content/catalog'
import { products } from '@/content/products'
import { ui } from '@/content/ui'
import { isLocale, localePath, t } from '@/lib/i18n'
import { pageMetadata } from '@/lib/seo'
import { quoteHref } from '@/lib/quote'
import { askLink } from '@/lib/whatsapp'

type Params = Promise<{ locale: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  return pageMetadata({
    locale,
    path: '/produk',
    title: t(catalogPage.label, locale),
    description: t(catalogPage.metaDescription, locale),
  })
}

export default async function CatalogPage({ params }: { params: Params }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const c = catalogPage

  return (
    <>
      <Breadcrumb
        label={t(ui.breadcrumb.label, locale)}
        items={[{ label: t(ui.breadcrumb.home, locale), href: localePath(locale, '/') }, { label: t(ui.breadcrumb.catalog, locale) }]}
      />
      <section aria-labelledby="catalog-title" className="pt-6 pb-16 lg:pb-24">
        <div className="wrap">
          <SectionHeading
            as="h1"
            id="catalog-title"
            label={t(c.count, locale).replace('{n}', String(products.length))}
            title={t(c.title, locale)}
            lead={t(c.lead, locale)}
          />
          <CatalogTabsSynced
            ariaLabel={t(ui.catalogTabs, locale)}
            emptyText={t(ui.noProducts, locale)}
            tabs={categories.map((cat) => ({ id: cat.id, label: t(cat.label, locale) }))}
            items={products.map((p, i) => ({
              key: p.slug,
              category: p.category,
              node: <ProductCard product={p} locale={locale} headingLevel="h2" priority={i === 0} />,
            }))}
          />
        </div>
      </section>
      <CtaBand
        headingId="catalog-cta"
        label={t(ui.product.cta.label, locale)}
        title={t(c.cta.title, locale)}
        lead={t(c.cta.lead, locale)}
        actions={
          <>
            <Link href={quoteHref(locale, { topik: 'oem' })} className={ctaPrimary}>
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
