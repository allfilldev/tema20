import type { ReactNode } from 'react'

interface CtaBandProps {
  label: string
  title: string
  lead?: string
  actions: ReactNode
  headingId?: string
}

/** Pita CTA gelap penutup halaman (detail produk, katalog, artikel). */
export function CtaBand({ label, title, lead, actions, headingId }: CtaBandProps) {
  return (
    <section aria-labelledby={headingId} className="bg-ink py-16 text-surface lg:py-[88px]">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-16 gap-y-8">
        <div className="flex-[1_1_520px]">
          <p className="eyebrow mb-4 text-accent">{label}</p>
          <h2 id={headingId} className="h2-display text-[clamp(32px,4vw,48px)]">
            {title}
          </h2>
          {lead && <p className="mt-4 mb-0 text-[17px] leading-relaxed text-[var(--footer-muted)]">{lead}</p>}
        </div>
        <div className="flex flex-wrap gap-3">{actions}</div>
      </div>
    </section>
  )
}

export const ctaPrimary =
  'inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[var(--radius-btn)] bg-accent px-6 font-semibold text-ink no-underline transition-colors hover:bg-accent-hover'
export const ctaOutlineLight =
  'inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[var(--radius-btn)] border border-surface px-6 font-semibold text-surface no-underline transition-colors hover:bg-surface hover:text-ink'
export const ctaOutline =
  'inline-flex h-[52px] items-center justify-center gap-2.5 rounded-[var(--radius-btn)] border border-ink px-6 font-semibold text-ink no-underline transition-colors hover:bg-ink hover:text-white'
