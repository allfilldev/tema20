import Link from 'next/link'
import { PackagingCard } from '@/components/PackagingCard'
import { SectionHeading } from '@/components/SectionHeading'
import { customPackaging, packaging, packagingSection } from '@/content/packaging'
import { revealAttrs } from '@/lib/reveal'
import { localePath, t, type Locale } from '@/lib/i18n'

/** Blok kemasan custom, dipakai di Beranda dan detail produk. */
export function CustomPackagingBlock({ locale, variant = 'home' }: { locale: Locale; variant?: 'home' | 'product' }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-5 rounded-[var(--radius-card)] bg-ink px-8 py-7 text-surface">
      <div>
        {variant === 'product' && (
          <p className="eyebrow mb-1.5 text-xs text-accent">{t(customPackaging.label, locale)}</p>
        )}
        <p className="m-0 font-display text-[22px] font-semibold">{t(customPackaging.title, locale)}</p>
        <p className="mt-1.5 mb-0 text-[15px] text-[var(--footer-muted)]">
          {t(variant === 'home' ? customPackaging.body : customPackaging.productBody, locale)}
        </p>
      </div>
      <Link
        href={localePath(locale, '/?topik=kemasan#penawaran')}
        className="inline-flex h-[52px] items-center rounded-[var(--radius-btn)] bg-accent px-6 font-semibold text-ink no-underline transition-colors hover:bg-accent-hover"
      >
        {t(customPackaging.cta, locale)}
      </Link>
    </div>
  )
}

/** 05 Kemasan: 4 kartu kemasan dan blok kemasan custom. */
export function Packaging({ locale }: { locale: Locale }) {
  const s = packagingSection
  return (
    <section id="kemasan" aria-labelledby="kemasan-title" className="section-y bg-surface">
      <div className="wrap">
        <SectionHeading
          id="kemasan-title"
          number={s.number}
          label={t(s.label, locale)}
          title={t(s.title, locale)}
          lead={s.lead && t(s.lead, locale)}
          reveal
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {packaging.map((p, i) => (
            <div key={p.id} {...revealAttrs(i)}>
              <PackagingCard item={p} locale={locale} />
            </div>
          ))}
        </div>
        <div {...revealAttrs()}>
          <CustomPackagingBlock locale={locale} />
        </div>
      </div>
    </section>
  )
}
