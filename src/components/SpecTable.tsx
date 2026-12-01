import type { ReactNode } from 'react'

export interface SpecTableRow {
  key: string
  label: string
  cells: string[]
}

interface SpecTableProps {
  columns: string[]
  rows: SpecTableRow[]
  /** Kolom nilai yang ditebalkan (index di `cells`). */
  emphasize?: number
  /** Bar gelap di atas tabel: judul kiri, label oranye kanan. */
  title?: string
  badge?: string
  /** Bar bawah: catatan dan aksi (misalnya tombol PDF). */
  footer?: ReactNode
  caption?: string
  /** `dark`: header tabel hitam seperti tabel spek di detail produk. */
  headTone?: 'light' | 'dark'
  className?: string
}

/** Tabel parameter. Data yang sama dipakai di Beranda, Detail, dan PDF. */
export function SpecTable({
  columns,
  rows,
  emphasize,
  title,
  badge,
  footer,
  caption,
  headTone = 'light',
  className = '',
}: SpecTableProps) {
  return (
    <div className={`min-w-0 overflow-hidden rounded-[var(--radius-card)] border border-line-strong bg-white ${className}`}>
      {(title || badge) && (
        <div className="flex justify-between gap-3 bg-ink px-6 py-[18px] font-mono text-xs tracking-[0.08em] text-surface uppercase">
          <span>{title}</span>
          {badge && <span className="text-accent">{badge}</span>}
        </div>
      )}
      <div className="table-scroll" tabIndex={0} role="region" aria-label={caption ?? title ?? columns[0]}>
        <table className="w-full min-w-[480px] border-collapse text-[15px]">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className={`text-left ${headTone === 'dark' ? 'bg-ink text-surface' : 'bg-surface'}`}>
              {columns.map((c) => (
                <th key={c} scope="col" className="px-6 py-3.5 font-semibold whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-t border-line">
                <th scope="row" className="px-6 py-4 text-left font-normal text-body">
                  {r.label}
                </th>
                {r.cells.map((cell, i) => (
                  <td key={i} className={`px-6 py-4 font-mono whitespace-nowrap ${emphasize === i ? 'font-medium text-ink' : ''}`}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footer && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-surface-soft px-6 py-[18px]">
          {footer}
        </div>
      )}
    </div>
  )
}
