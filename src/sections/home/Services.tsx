import Image from 'next/image'
import Link from 'next/link'
import { CheckIcon } from '@/components/icons'
import { SectionHeading } from '@/components/SectionHeading'
import { services, servicesSection } from '@/content/services'
import { revealAttrs } from '@/lib/reveal'
import { localePath, t, type Locale } from '@/lib/i18n'

/** 02 Layanan: OEM, Ekspor, R&D. CTA membuka formulir dengan topik terisi. */
export function Services({ locale }: { locale: Locale }) {
  const s = servicesSection
  return (
    <section id="layanan" aria-labelledby="layanan-title" className="section-y bg-white">
      <div className="wrap">
        <SectionHeading
          id="layanan-title"
          number={s.number}
          label={t(s.label, locale)}
          title={t(s.title, locale)}
          lead={s.lead && t(s.lead, locale)}
          reveal
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => (
            <article key={svc.id} {...revealAttrs(i)} className="flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-line">
              <div className="relative">
                <Image
                  src={svc.image}
                  alt={t(svc.alt, locale)}
                  width={1024}
                  height={768}
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  className="block h-[300px] w-full object-cover"
                />
                <span className="absolute top-4 left-4 rounded-full bg-ink px-3 py-1.5 font-mono text-xs text-white uppercase">
                  {svc.letter} · {t(svc.tag, locale)}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="m-0 font-display text-2xl font-semibold">{t(svc.title, locale)}</h3>
                <p className="m-0 text-base leading-relaxed text-body">{t(svc.summary, locale)}</p>
                <ul className="mt-1 mb-0 flex list-none flex-col gap-2 p-0 text-[15px]">
                  {svc.points.map((pt, i) => (
                    <li key={i} className="flex gap-2.5">
                      <CheckIcon className="mt-0.5 text-accent-text" />
                      {t(pt, locale)}
                    </li>
                  ))}
                </ul>
                <Link
                  href={localePath(locale, `/?topik=${svc.id}#penawaran`)}
                  className="mt-auto inline-flex min-h-11 items-center pt-3 text-[15px] font-semibold text-ink no-underline hover:text-accent-text"
                >
                  {t(svc.cta, locale)}&nbsp;<span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
