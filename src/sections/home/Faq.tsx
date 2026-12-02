import { Button } from '@/components/Button'
import { FaqList } from '@/components/FaqList'
import { faq, faqSection } from '@/content/faq'
import { ui } from '@/content/ui'
import { revealAttrs } from '@/lib/reveal'
import { t, type Locale } from '@/lib/i18n'
import { askLink } from '@/lib/whatsapp'

/** 07 FAQ: 6 pertanyaan, pertama terbuka. */
export function Faq({ locale }: { locale: Locale }) {
  const s = faqSection
  return (
    <section id="faq" aria-labelledby="faq-title" className="section-y bg-surface">
      <div className="wrap flex flex-wrap gap-x-[72px] gap-y-12">
        <div {...revealAttrs()} className="flex-[1_1_340px]">
          <p className="eyebrow mb-4 text-accent-text">
            {s.number} / {t(s.label, locale)}
          </p>
          <h2 id="faq-title" className="h2-display">
            {t(s.title, locale)}
          </h2>
          {s.lead && <p className="mt-5 mb-7 text-[17px] leading-relaxed text-body">{t(s.lead, locale)}</p>}
          <Button href={askLink(locale)} variant="outline" external>
            {t(ui.askWhatsApp, locale)}
          </Button>
        </div>
        <div {...revealAttrs(1)} className="min-w-0 flex-[1.6_1_520px]">
          <FaqList items={faq} locale={locale} name="faq" />
        </div>
      </div>
    </section>
  )
}
