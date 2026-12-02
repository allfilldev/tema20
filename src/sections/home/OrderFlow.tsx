import { Button } from '@/components/Button'
import { OrderSteps } from '@/components/OrderSteps'
import { SectionHeading } from '@/components/SectionHeading'
import { orderFlowSection, orderSteps } from '@/content/orderFlow'
import { revealAttrs } from '@/lib/reveal'
import { t, type Locale } from '@/lib/i18n'

/** 03 Alur order: 6 langkah, section gelap. */
export function OrderFlow({ locale }: { locale: Locale }) {
  const s = orderFlowSection
  return (
    <section id="alur" aria-labelledby="alur-title" className="section-y bg-ink text-surface">
      <div className="wrap">
        <SectionHeading
          id="alur-title"
          tone="dark"
          number={s.number}
          label={t(s.label, locale)}
          title={t(s.title, locale)}
          lead={s.lead && t(s.lead, locale)}
          reveal
        />
        <OrderSteps steps={orderSteps} locale={locale} reveal />
        <div {...revealAttrs()} className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-dark-line pt-7">
          <p className="m-0 text-base text-[var(--footer-muted)]">{t(s.afterDp, locale)}</p>
          <Button href="#penawaran">{t(s.cta, locale)}</Button>
        </div>
      </div>
    </section>
  )
}
