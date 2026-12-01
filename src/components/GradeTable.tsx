import type { Grade } from '@/content/products'
import { specLabel, type SpecKey } from '@/content/specs'
import { ui } from '@/content/ui'
import { formatSpec } from '@/lib/format'
import { t, type Locale } from '@/lib/i18n'

/** Tabel grade produk: kolom spek mengikuti urutan spek grade pertama, lalu "Cocok untuk". */
export function GradeTable({ grades, locale, caption }: { grades: Grade[]; locale: Locale; caption: string }) {
  const keys = grades[0]?.specs.map((s) => s.key) ?? []
  return (
    <div className="table-scroll rounded-[var(--radius-card)] border border-line-strong" tabIndex={0} role="region" aria-label={caption}>
      <table className="w-full min-w-[720px] border-collapse text-[15px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-surface text-left">
            <th scope="col" className="px-[22px] py-[15px] font-semibold">
              {t(ui.product.grade, locale)}
            </th>
            {keys.map((k) => (
              <th key={k} scope="col" className="px-[22px] py-[15px] font-semibold">
                {t(specLabel[k as SpecKey] ?? { id: k, en: k }, locale)}
              </th>
            ))}
            <th scope="col" className="px-[22px] py-[15px] font-semibold">
              {t(ui.product.grades.fit, locale)}
            </th>
          </tr>
        </thead>
        <tbody>
          {grades.map((g) => (
            <tr key={g.id} className="border-t border-line">
              <th scope="row" className="px-[22px] py-4 text-left font-semibold">
                {t(g.name, locale)}
              </th>
              {keys.map((k) => {
                const spec = g.specs.find((s) => s.key === k)
                return (
                  <td key={k} className="px-[22px] py-4 font-mono whitespace-nowrap">
                    {spec ? formatSpec(spec.value, locale) : '-'}
                  </td>
                )
              })}
              <td className="px-[22px] py-4 text-body">{t(g.fit, locale)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
