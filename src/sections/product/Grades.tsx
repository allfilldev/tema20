import { GradeTable } from '@/components/GradeTable'
import { SectionHeading } from '@/components/SectionHeading'
import type { Product } from '@/content/products'
import { ui } from '@/content/ui'
import { t, type Locale } from '@/lib/i18n'

/** 02 Grade: tabel grade. Tidak dirender bila produk tidak punya grade. */
export function Grades({ product, locale, number }: { product: Product; locale: Locale; number: string }) {
  if (!product.grades?.length) return null
  const g = ui.product.grades
  return (
    <section id="grade" aria-labelledby="grade-title" className="bg-white py-16 lg:py-24">
      <div className="wrap">
        <SectionHeading
          id="grade-title"
          number={number}
          label={t(g.label, locale)}
          title={t(g.title, locale)}
          lead={t(g.lead, locale)}
        />
        <div className="mt-10">
          <GradeTable grades={product.grades} locale={locale} caption={`${t(g.label, locale)} ${t(product.name, locale)}`} />
        </div>
      </div>
    </section>
  )
}
