import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/content/products'
import { getCategory } from '@/content/catalog'
import { ui } from '@/content/ui'
import { formatSpec } from '@/lib/format'
import { localePath, t, type Locale } from '@/lib/i18n'

interface ProductCardProps {
  product: Product
  locale: Locale
  headingLevel?: 'h3' | 'h2'
  /** Foto di atas lipatan (kartu pertama katalog): dimuat lebih dulu. */
  priority?: boolean
}

export const productCardSizes = '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'

/** Kartu katalog: foto, kategori + SKU, nama, 3 atribut, link detail. */
export function ProductCard({ product, locale, headingLevel: H = 'h3', priority = false }: ProductCardProps) {
  return (
    <Link
      href={localePath(locale, `/produk/${product.slug}`)}
      className="pcard group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] border border-line bg-white text-ink no-underline"
    >
      {/* Garis aksen yang memanjang saat hover. */}
      <span aria-hidden="true" className="pcard-bar absolute inset-x-0 top-0 z-10 h-[3px] bg-accent" />
      <div className="flex h-[230px] items-center justify-center overflow-hidden bg-media">
        <Image
          src={product.images.main}
          alt={t(product.alt, locale)}
          width={460}
          height={460}
          sizes="230px"
          priority={priority}
          fetchPriority={priority ? 'high' : 'auto'}
          className="pcard-img h-[230px] w-[230px] object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col px-[22px] pt-5 pb-[22px]">
        <p className="m-0 font-mono text-xs text-accent-text uppercase">
          {t(getCategory(product.category).short, locale)} · {product.sku}
        </p>
        <H className="mt-1.5 mb-3.5 font-display text-[22px] font-semibold">{t(product.name, locale)}</H>
        <dl className="m-0">
          {product.cardAttrs.map((a) => (
            <div key={a.key} className="flex justify-between gap-3 border-t border-line py-2.5 text-sm">
              <dt className="text-body">{t(a.label, locale)}</dt>
              <dd className="m-0 text-right font-mono">{formatSpec(a.value, locale)}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-auto pt-4 text-sm font-semibold group-hover:text-accent-text">
          {t(ui.viewSpecs, locale)} <span aria-hidden="true" className="pcard-arrow inline-block">→</span>
        </p>
      </div>
    </Link>
  )
}
