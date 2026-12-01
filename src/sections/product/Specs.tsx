import { DownloadIcon } from '@/components/icons'
import { ctaOutline } from '@/components/CtaBand'
import { SpecTable } from '@/components/SpecTable'
import { specFootnote, type Product } from '@/content/products'
import { ui } from '@/content/ui'
import { specTableRows } from '@/lib/format'
import { t, type Locale } from '@/lib/i18n'

/** 01 Spesifikasi: paragraf proses, tabel parameter, tombol PDF. */
export function Specs({ product, locale, number }: { product: Product; locale: Locale; number: string }) {
  const s = ui.product.specs
  return (
    <section id="spesifikasi" aria-labelledby="spesifikasi-title" className="bg-surface py-16 lg:py-24">
      <div className="wrap flex flex-wrap items-start gap-x-[72px] gap-y-12">
        <div className="flex-[1_1_340px]">
          <p className="eyebrow mb-4 text-accent-text">
            {number} / {t(s.label, locale)}
          </p>
          <h2 id="spesifikasi-title" className="h2-display">
            {t(s.title, locale)}
          </h2>
          <p className="mt-[18px] mb-0 text-base leading-[1.65] text-body">{t(product.specIntro, locale)}</p>
          <p className="mt-3.5 mb-7 text-base leading-[1.65] text-body">{t(specFootnote, locale)}</p>
          <a href={`/spesifikasi/${product.sku}`} download className={ctaOutline}>
            <DownloadIcon />
            {t(ui.downloadSpecPdf, locale)}
          </a>
        </div>
        <SpecTable
          className="flex-[1.6_1_560px]"
          headTone="dark"
          caption={`${t(s.title, locale)} ${t(product.name, locale)}`}
          columns={[t(s.parameter, locale), t(s.value, locale), t(s.unit, locale)]}
          emphasize={0}
          rows={specTableRows(product.specs, locale).map((r) => ({ key: r.key, label: r.label, cells: [r.value, r.unit] }))}
        />
      </div>
    </section>
  )
}
