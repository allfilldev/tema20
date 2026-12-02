import { Button } from '@/components/Button'
import { MapEmbed } from '@/components/MapEmbed'
import { officeSection } from '@/content/home'
import { site } from '@/content/site'
import { revealAttrs } from '@/lib/reveal'
import { t, type Locale } from '@/lib/i18n'
import { waLink } from '@/lib/whatsapp'

/** 08 Kantor: alamat, jam, kontak, peta. */
export function Office({ locale }: { locale: Locale }) {
  const s = officeSection
  const c = site.contact
  const dt = 'font-mono text-[13px] text-muted uppercase pt-0.5'
  const link = 'text-ink underline decoration-line-strong underline-offset-4 hover:text-accent-text'
  return (
    <section id="kontak" aria-labelledby="kontak-title" className="section-y bg-white">
      <div className="wrap flex flex-wrap items-stretch gap-x-[72px] gap-y-12">
        <div {...revealAttrs()} className="flex-[1_1_380px]">
          <p className="eyebrow mb-4 text-accent-text">
            {s.number} / {t(s.label, locale)}
          </p>
          <h2 id="kontak-title" className="h2-display">
            {t(s.title, locale)}
          </h2>
          <dl className="my-8 grid grid-cols-[100px_1fr] gap-x-5 gap-y-3.5 text-base sm:grid-cols-[120px_1fr]">
            <dt className={dt}>{t(s.labels.address, locale)}</dt>
            <dd className="m-0 leading-normal">{c.address}</dd>
            <dt className={dt}>{t(s.labels.hours, locale)}</dt>
            <dd className="m-0">{t(c.hours, locale)}</dd>
            <dt className={dt}>{t(s.labels.whatsapp, locale)}</dt>
            <dd className="m-0">
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className={link}>
                {c.whatsappDisplay}
              </a>
            </dd>
            <dt className={dt}>{t(s.labels.email, locale)}</dt>
            <dd className="m-0">
              <a href={`mailto:${c.email}`} className={link}>
                {c.email}
              </a>
            </dd>
          </dl>
          <Button href={c.mapsUrl} variant="outline" external>
            {t(s.openMaps, locale)}
          </Button>
        </div>
        <div {...revealAttrs(1)} className="flex min-h-[380px] flex-[1.4_1_480px]">
          <MapEmbed src={c.mapsEmbed} title={t(s.mapTitle, locale)} className="flex-1" />
        </div>
      </div>
    </section>
  )
}
