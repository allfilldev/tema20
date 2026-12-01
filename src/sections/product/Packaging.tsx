import Link from 'next/link'
import { ctaPrimary } from '@/components/CtaBand'
import { PackagingCard } from '@/components/PackagingCard'
import { customPackaging, getPackaging } from '@/content/packaging'
import type { Product } from '@/content/products'
import { ui } from '@/content/ui'
import { t, type Locale } from '@/lib/i18n'
import { quoteHref } from '@/lib/quote'

/** 03 Kemasan: kemasan yang berlaku untuk produk ini dan blok custom. */
export function ProductPackaging({ product, locale, number, tone }: { product: Product; locale: Locale; number: string; tone: 'white' | 'surface' }) {
  const s = ui.product.packaging
  return (
    <section id="kemasan" aria-labelledby="kemasan-title" className={`py-16 lg:py-24 ${tone === 'surface' ? 'bg-surface' : 'bg-white'}`}>
      <div className="wrap">
        <p className="eyebrow mb-4 text-accent-text">
          {number} / {t(s.label, locale)}
        </p>
        <h2 id="kemasan-title" className="h2-display">
          {t(s.title, locale)}
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {product.packaging.map((id) => (
            <PackagingCard key={id} item={getPackaging(id)} locale={locale} variant="product" />
          ))}
          <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] bg-ink p-7 text-surface">
            <div>
              <p className="m-0 font-mono text-xs text-accent uppercase">{t(customPackaging.label, locale)}</p>
              <h3 className="mt-2.5 mb-2 font-display text-2xl font-semibold">{t(customPackaging.title, locale)}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-[var(--footer-muted)]">{t(customPackaging.productBody, locale)}</p>
            </div>
            <Link href={quoteHref(locale, { produk: product.slug, topik: 'kemasan' })} className={`${ctaPrimary} self-start`}>
              {t(customPackaging.cta, locale)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
