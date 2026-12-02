import Image from 'next/image'
import { CheckIcon, DownloadIcon } from '@/components/icons'
import { SpecTable } from '@/components/SpecTable'
import { qualitySection, referenceTable } from '@/content/quality'
import { formatSpec } from '@/lib/format'
import { revealAttrs } from '@/lib/reveal'
import { t, type Locale } from '@/lib/i18n'

/** 04 Mutu: 4 poin cek mutu dan tabel lembar spek acuan. */
export function Quality({ locale }: { locale: Locale }) {
  const s = qualitySection
  const tb = s.table
  return (
    <section id="mutu" aria-labelledby="mutu-title" className="section-y bg-white">
      <div className="wrap flex flex-wrap items-start gap-x-[72px] gap-y-14">
        <div {...revealAttrs()} className="min-w-0 flex-[1_1_420px]">
          <p className="eyebrow mb-4 text-accent-text">
            {s.number} / {t(s.label, locale)}
          </p>
          <h2 id="mutu-title" className="h2-display">
            {t(s.title, locale)}
          </h2>
          {s.lead && <p className="mt-5 mb-7 text-[17px] leading-relaxed text-body">{t(s.lead, locale)}</p>}
          <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
            {s.points.map((pt, i) => (
              <li key={i} className="flex gap-3 text-base">
                <CheckIcon className="mt-0.5 text-accent-text" />
                {t(pt, locale)}
              </li>
            ))}
          </ul>
          <Image
            src={s.image}
            alt={t(s.alt, locale)}
            width={1365}
            height={768}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="mt-9 block h-[260px] w-full rounded-[var(--radius-card)] object-cover"
          />
        </div>

        <div {...revealAttrs(1)} className="min-w-0 flex-[1_1_560px]">
        <SpecTable
          title={t(tb.title, locale)}
          badge={t(tb.product, locale)}
          caption={`${t(tb.title, locale)}: ${t(tb.product, locale)}`}
          columns={[t(tb.columns.parameter, locale), t(tb.columns.export, locale), t(tb.columns.domestic, locale)]}
          emphasize={0}
          rows={referenceTable.map((r, i) => ({
            key: String(i),
            label: t(r.label, locale),
            cells: [formatSpec(r.export, locale), formatSpec(r.domestic, locale)],
          }))}
          footer={
            <>
              <p className="m-0 max-w-[320px] text-[13px] text-muted">{t(tb.note, locale)}</p>
              <a
                href={`/spesifikasi/${tb.pdfSku}`}
                download
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink no-underline hover:text-accent-text"
              >
                <DownloadIcon />
                {t(tb.download, locale)}
              </a>
            </>
          }
        />
        </div>
      </div>
    </section>
  )
}
