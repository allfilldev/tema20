import { QuoteForm, type QuoteFormProps } from '@/components/QuoteForm'
import { quoteSection } from '@/content/home'
import { gradeNames, products } from '@/content/products'
import { topicNames } from '@/content/services'
import { revealAttrs } from '@/lib/reveal'
import { t, type Locale } from '@/lib/i18n'

/** Props formulir dari konten, sudah dilokalkan (supaya data produk lengkap tidak ikut ke bundle client). */
export function quoteFormProps(locale: Locale): QuoteFormProps {
  return {
    locale,
    products: products.map((p) => ({
      slug: p.slug,
      sku: p.sku,
      name: t(p.name, locale),
      sizes: p.sizes,
      grades: p.grades?.map((g) => g.id),
    })),
    grades: Object.entries(gradeNames).map(([id, name]) => ({ id, name: t(name, locale) })),
    topics: Object.fromEntries(Object.entries(topicNames).map(([id, name]) => [id, t(name, locale)])),
  }
}

/** 09 Penawaran: formulir yang dikirim ke WhatsApp. */
export function Quote({ locale }: { locale: Locale }) {
  const s = quoteSection
  return (
    <section id="penawaran" aria-labelledby="penawaran-title" className="section-y bg-ink text-surface">
      <div className="wrap flex flex-wrap items-start gap-x-20 gap-y-12">
        <div {...revealAttrs()} className="flex-[1_1_420px]">
          <p className="eyebrow mb-4 text-accent">
            {s.number} / {t(s.label, locale)}
          </p>
          <h2 id="penawaran-title" className="h2-display text-[clamp(36px,4.6vw,56px)]">
            {t(s.title, locale)}
          </h2>
          {s.lead && (
            <p className="mt-6 mb-0 max-w-[460px] text-[17px] leading-relaxed text-[var(--footer-muted)]">{t(s.lead, locale)}</p>
          )}
        </div>
        <div {...revealAttrs(1)} className="min-w-0 flex-[1_1_480px]">
          <QuoteForm {...quoteFormProps(locale)} />
        </div>
      </div>
    </section>
  )
}
