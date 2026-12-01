import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/Breadcrumb'
import { CtaBand, ctaOutlineLight, ctaPrimary } from '@/components/CtaBand'
import { QuoteLink } from '@/components/QuoteLink'
import { getCategory } from '@/content/catalog'
import { getProduct, products } from '@/content/products'
import { ui } from '@/content/ui'
import { isLocale, localePath, locales, t } from '@/lib/i18n'
import { formatSpec } from '@/lib/format'
import { absoluteUrl, pageMetadata } from '@/lib/seo'
import { site } from '@/content/site'
import { JsonLd } from '@/components/JsonLd'
import { askLink } from '@/lib/whatsapp'
import { Summary } from '@/sections/product/Summary'
import { Specs } from '@/sections/product/Specs'
import { Grades } from '@/sections/product/Grades'
import { ProductPackaging } from '@/sections/product/Packaging'
import { ProductFaq } from '@/sections/product/ProductFaq'
import { Related } from '@/sections/product/Related'

export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })))
}

type Params = Promise<{ locale: string; slug: string }>

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params
  const product = getProduct(slug)
  if (!product || !isLocale(locale)) return {}
  return pageMetadata({
    locale,
    path: `/produk/${slug}`,
    title: `${t(product.name, locale)} (${product.sku})`,
    description: t(product.summary, locale),
  })
}

export default async function ProductPage({ params }: { params: Params }) {
  const { locale, slug } = await params
  const product = getProduct(slug)
  if (!product || !isLocale(locale)) notFound()

  const name = t(product.name, locale)
  const category = getCategory(product.category)
  const hasGrades = Boolean(product.grades?.length)
  // Penomoran dan warna latar section mengikuti section yang benar-benar tampil.
  const n = (i: number) => String(i).padStart(2, '0')
  const packagingNo = hasGrades ? 3 : 2
  const packagingTone = hasGrades ? 'surface' : 'white'
  const faqTone = packagingTone === 'surface' ? 'white' : 'surface'
  const c = ui.product.cta

  return (
    <>
      <Breadcrumb
        label={t(ui.breadcrumb.label, locale)}
        items={[
          { label: t(ui.breadcrumb.home, locale), href: localePath(locale, '/') },
          { label: t(ui.breadcrumb.catalog, locale), href: localePath(locale, '/produk') },
          { label: t(category.longLabel, locale), href: localePath(locale, `/produk?kategori=${category.id}`) },
          { label: name },
        ]}
      />
      <Summary product={product} locale={locale} />
      <Specs product={product} locale={locale} number={n(1)} />
      <Grades product={product} locale={locale} number={n(2)} />
      <ProductPackaging product={product} locale={locale} number={n(packagingNo)} tone={packagingTone} />
      <ProductFaq product={product} locale={locale} number={n(packagingNo + 1)} tone={faqTone} />
      <Related product={product} locale={locale} tone={faqTone} />
      <CtaBand
        headingId="product-cta"
        label={t(c.label, locale)}
        title={t(c.title, locale).replace('{product}', name)}
        lead={t(c.lead, locale)}
        actions={
          <>
            <QuoteLink locale={locale} slug={product.slug} className={ctaPrimary}>
              {t(c.form, locale)}
            </QuoteLink>
            <a href={askLink(locale, name)} target="_blank" rel="noopener noreferrer" className={ctaOutlineLight}>
              {t(c.whatsapp, locale)}
            </a>
          </>
        }
      />
      {/* Tanpa `offers`: tidak ada harga di tema ini. */}
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Product',
          name,
          sku: product.sku,
          description: t(product.summary, locale),
          category: t(category.longLabel, locale),
          image: [product.images.main, ...product.images.gallery.map((g) => g.src)].map(absoluteUrl),
          url: absoluteUrl(localePath(locale, `/produk/${product.slug}`)),
          brand: { '@type': 'Brand', name: site.name },
          manufacturer: { '@type': 'Organization', name: site.name },
          material: t(product.material, locale),
          additionalProperty: product.specs.map((s) => ({
            '@type': 'PropertyValue',
            name: t(s.label, locale),
            value: formatSpec(s.value, locale),
          })),
        }}
      />
    </>
  )
}
