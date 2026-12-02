import Link from 'next/link'
import { GuideCard } from '@/components/GuideCard'
import { guidesSection } from '@/content/home'
import { guides } from '@/content/guides'
import { revealAttrs } from '@/lib/reveal'
import { localePath, t, type Locale } from '@/lib/i18n'

/** 06 Panduan: 3 kartu artikel. */
export function Guides({ locale }: { locale: Locale }) {
  const s = guidesSection
  return (
    <section id="panduan" aria-labelledby="panduan-title" className="section-y bg-white">
      <div className="wrap">
        <div {...revealAttrs()} className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 text-accent-text">
              {s.number} / {t(s.label, locale)}
            </p>
            <h2 id="panduan-title" className="h2-display">
              {t(s.title, locale)}
            </h2>
          </div>
          <Link
            href={localePath(locale, '/panduan')}
            className="inline-flex min-h-11 items-center text-[15px] font-semibold text-ink no-underline hover:text-accent-text"
          >
            {t(s.all, locale)}&nbsp;<span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g, i) => (
            <div key={g.slug} {...revealAttrs(i)}>
              <GuideCard guide={g} locale={locale} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
