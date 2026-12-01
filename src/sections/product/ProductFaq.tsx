import type { Product } from '@/content/products'
import { ui } from '@/content/ui'
import { t, type Locale } from '@/lib/i18n'

/** 04 Tanya jawab: pertanyaan khusus produk, terbuka semua dalam 2 kolom. */
export function ProductFaq({ product, locale, number, tone }: { product: Product; locale: Locale; number: string; tone: 'white' | 'surface' }) {
  if (!product.faq.length) return null
  const s = ui.product.faq
  return (
    <section id="tanya-jawab" aria-labelledby="faq-title" className={`py-16 lg:py-24 ${tone === 'surface' ? 'bg-surface' : 'bg-white'}`}>
      <div className="wrap">
        <p className="eyebrow mb-4 text-accent-text">
          {number} / {t(s.label, locale)}
        </p>
        <h2 id="faq-title" className="h2-display">
          {t(s.title, locale).replace('{product}', t(product.name, locale))}
        </h2>
        <dl className="m-0 mt-8 grid gap-x-12 md:grid-cols-2">
          {product.faq.map((f, i) => (
            <div key={i} className="border-t border-line py-6">
              <dt className="mb-2 text-[17px] font-semibold">{t(f.q, locale)}</dt>
              <dd className="m-0 text-[15px] leading-relaxed text-body">{t(f.a, locale)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
