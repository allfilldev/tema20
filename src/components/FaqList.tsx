import type { L, Locale } from '@/lib/i18n'

interface FaqListProps {
  items: { q: L; a: L }[]
  locale: Locale
  /** Nama grup <details>: hanya satu yang terbuka sekaligus. */
  name: string
  /** Index yang terbuka saat halaman dimuat. */
  defaultOpen?: number
}

/** Accordion FAQ memakai <details name> bawaan browser, tanpa JavaScript. */
export function FaqList({ items, locale, name, defaultOpen = 0 }: FaqListProps) {
  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      {items.map((item, i) => (
        <details
          key={i}
          name={name}
          open={i === defaultOpen}
          className="group rounded-[var(--radius-card)] border border-line bg-white"
        >
          <summary className="flex min-h-[60px] cursor-pointer items-center justify-between gap-4 px-[22px] py-3 text-base font-semibold">
            {item.q[locale]}
            <span aria-hidden="true" className="font-mono text-accent-text">
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">−</span>
            </span>
          </summary>
          <p className="m-0 px-[22px] pb-5 text-[15px] leading-relaxed text-body">{item.a[locale]}</p>
        </details>
      ))}
    </div>
  )
}
