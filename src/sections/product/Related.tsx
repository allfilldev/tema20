import Image from 'next/image'
import Link from 'next/link'
import { getRelated, type Product } from '@/content/products'
import { ui } from '@/content/ui'
import { formatSpec } from '@/lib/format'
import { localePath, t, type Locale } from '@/lib/i18n'

/** Produk serupa: 3 produk, kategori sama lebih dulu. */
export function Related({ product, locale, tone }: { product: Product; locale: Locale; tone: 'white' | 'surface' }) {
  const items = getRelated(product)
  if (!items.length) return null
  return (
    <section aria-labelledby="related-title" className={`pb-16 lg:pb-24 ${tone === 'surface' ? 'bg-surface' : 'bg-white'}`}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-line pt-16 lg:pt-[72px]">
          <h2 id="related-title" className="h2-display">
            {t(ui.product.related, locale)}
          </h2>
          <Link
            href={localePath(locale, '/produk')}
            className="inline-flex min-h-11 items-center text-[15px] font-semibold text-ink no-underline hover:text-accent-text"
          >
            {t(ui.product.viewCatalog, locale)}&nbsp;<span aria-hidden="true">→</span>
          </Link>
        </div>
        <ul className="m-0 mt-8 grid list-none gap-6 p-0 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <li key={r.slug}>
              <Link
                href={localePath(locale, `/produk/${r.slug}`)}
                className="group flex items-center gap-[18px] rounded-[var(--radius-card)] border border-line bg-white p-3.5 text-ink no-underline transition-shadow hover:shadow-lg hover:shadow-black/5"
              >
                <span className="flex h-28 w-28 flex-none items-center justify-center overflow-hidden rounded-[var(--radius-btn)] bg-media">
                  <Image src={r.images.main} alt={t(r.alt, locale)} width={224} height={224} sizes="112px" className="h-28 w-28 object-cover" />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-xs text-accent-text">{r.sku}</span>
                  <span className="mt-1 block font-display text-[19px] font-semibold group-hover:text-accent-text">{t(r.name, locale)}</span>
                  <span className="mt-1.5 block font-mono text-[13px] text-muted">
                    {r.cardAttrs
                      .slice(0, 2)
                      .map((a) => formatSpec(a.value, locale))
                      .join(' · ')}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
