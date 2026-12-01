import { ctaOutline, ctaPrimary } from '@/components/CtaBand'
import { ProductGallery } from '@/components/ProductGallery'
import { QuoteLink } from '@/components/QuoteLink'
import { SpecStats } from '@/components/SpecStats'
import { VariantPicker } from '@/components/VariantPicker'
import type { Product } from '@/content/products'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { t, type Locale } from '@/lib/i18n'
import { askLink } from '@/lib/whatsapp'

/** Galeri, info produk, pilihan grade/ukuran, MOQ, dan CTA. */
export function Summary({ product, locale }: { product: Product; locale: Locale }) {
  const p = ui.product
  const name = t(product.name, locale)
  const images = [
    { src: product.images.main, alt: t(product.alt, locale) },
    ...product.images.gallery.map((g) => ({ src: g.src, alt: t(g.alt, locale) })),
  ]

  return (
    <section className="pt-4 pb-16 lg:pb-24">
      <div className="wrap flex flex-wrap items-start gap-x-16 gap-y-12">
        <div className="min-w-0 flex-[1.1_1_520px]">
          <ProductGallery images={images} sku={product.sku} thumbLabel={t(p.galleryThumb, locale)} />
        </div>

        <div className="min-w-0 flex-[1_1_440px]">
          <p className="eyebrow mb-4 text-accent-text">{t(product.material, locale)}</p>
          <h1 className="m-0 font-display text-[clamp(38px,4.4vw,56px)] leading-[1.04] font-semibold tracking-[-0.03em]">
            {name}
          </h1>
          <p className="mt-[18px] mb-0 text-[17px] leading-relaxed text-body">{t(product.summary, locale)}</p>
          <ul className="m-0 mt-5 flex list-none flex-wrap gap-2 p-0" aria-label="Tag">
            {t(product.tags, locale).map((tag) => (
              <li key={tag} className="rounded-full border border-line-strong px-3 py-1.5 font-mono text-xs">
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <SpecStats stats={product.stats} locale={locale} />
          </div>

          <VariantPicker
            grades={(product.grades ?? []).map((g) => ({ id: g.id, name: t(g.name, locale) }))}
            sizes={product.sizes ?? []}
            gradeLabel={t(p.grade, locale)}
            sizeLabel={t(p.size, locale)}
          />

          <div className="mt-6 rounded-[var(--radius-card)] border border-line bg-surface-soft px-[18px] py-4">
            <p className="m-0 font-mono text-[11px] tracking-[0.08em] text-muted uppercase">{t(p.moq, locale)}</p>
            <p className="mt-1 mb-0 text-[15px]">{t(product.moq, locale)}</p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <QuoteLink locale={locale} slug={product.slug} className={ctaPrimary}>
              {t(ui.requestQuote, locale)}
            </QuoteLink>
            <a href={askLink(locale, name)} target="_blank" rel="noopener noreferrer" className={ctaOutline}>
              {t(ui.askWhatsApp, locale)}
            </a>
          </div>

          {site.marketplaceUrl && (
            <a
              href={site.marketplaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center text-sm text-body"
            >
              {t(p.marketplace, locale)}&nbsp;<span aria-hidden="true">→</span>
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
