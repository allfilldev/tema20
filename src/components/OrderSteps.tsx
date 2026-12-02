import type { OrderStep } from '@/content/orderFlow'
import { revealAttrs } from '@/lib/reveal'
import { t, type Locale } from '@/lib/i18n'

/** 6 langkah alur order dengan garis penghubung di desktop. */
export function OrderSteps({ steps, locale, reveal = false }: { steps: OrderStep[]; locale: Locale; reveal?: boolean }) {
  return (
    <ol className="relative m-0 mt-16 grid list-none gap-x-6 gap-y-8 p-0 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
      <li aria-hidden="true" className="absolute inset-x-0 top-[22px] hidden h-px bg-dark-line xl:block" />
      {steps.map((step, i) => (
        <li key={i} {...(reveal ? revealAttrs(i) : {})} className="relative">
          <span
            className={`flex h-11 w-11 items-center justify-center rounded-full font-mono text-sm ${
              i === 0 ? 'bg-accent font-medium text-ink' : 'border border-dark-border bg-ink text-surface'
            }`}
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <p className="mt-5 mb-1.5 text-[17px] font-semibold">{t(step.title, locale)}</p>
          <p className="m-0 text-sm leading-normal text-[var(--footer-muted)]">{t(step.body, locale)}</p>
          {step.duration && (
            <span className="mt-3 inline-block rounded-full border border-dark-border px-2.5 py-1 font-mono text-xs text-accent-hover">
              {t(step.duration, locale)}
            </span>
          )}
        </li>
      ))}
    </ol>
  )
}
