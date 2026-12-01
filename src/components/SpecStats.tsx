import type { SpecRow } from '@/content/products'
import { formatSpecParts } from '@/lib/format'
import { t, type Locale } from '@/lib/i18n'

interface SpecStatsProps {
  stats: SpecRow[]
  locale: Locale
  /** `hero`: kaca gelap di bawah hero. `detail`: grid di halaman produk. */
  variant?: 'hero' | 'detail'
}

// Garis antar sel: 2 kolom di mobile, 4 kolom di desktop.
const heroCell = [
  'border-r border-b pr-4 lg:border-b-0 lg:pr-6',
  'border-b pl-4 lg:border-r lg:border-b-0 lg:px-6',
  'border-r pr-4 lg:px-6',
  'pl-4 lg:px-6',
]

/** 4 angka spek: angka besar mono, satuan kecil, label di bawahnya. */
export function SpecStats({ stats, locale, variant = 'detail' }: SpecStatsProps) {
  const hero = variant === 'hero'
  return (
    <dl
      className={
        hero
          ? 'm-0 grid grid-cols-2 lg:grid-cols-4'
          : 'm-0 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius-card)] border border-line bg-line'
      }
    >
      {stats.map((s, i) => {
        const { main, unit } = formatSpecParts(s.value, locale)
        // Operator ≥/≤ ditulis rapat seperti mockup, supaya tidak patah baris.
        const value = main.replace(/^([≥≤]) /, '$1')
        return (
          <div
            key={s.key + i}
            className={
              hero
                ? `flex flex-col-reverse border-white/12 py-5 lg:py-[26px] ${heroCell[i % 4]}`
                : 'flex flex-col-reverse bg-white px-5 py-4'
            }
          >
            <dt className={`mt-1 text-[13px] ${hero ? 'text-white/70' : 'text-muted'}`}>{t(s.label, locale)}</dt>
            <dd className={`m-0 font-mono font-medium ${hero ? 'text-2xl lg:text-[32px]' : 'text-xl text-ink sm:text-[22px]'}`}>
              <span className="whitespace-nowrap">{value}</span>
              {unit && <span className={`ml-1.5 text-sm ${hero ? 'text-white/60' : 'text-muted'}`}>{unit}</span>}
            </dd>
          </div>
        )
      })}
    </dl>
  )
}
