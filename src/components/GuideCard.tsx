import Image from 'next/image'
import Link from 'next/link'
import { guidesPage, type Guide } from '@/content/guides'
import { localePath, t, type Locale } from '@/lib/i18n'

/** Kartu artikel: foto, kategori + waktu baca, judul. */
export function GuideCard({
  guide,
  locale,
  headingLevel: H = 'h3',
  priority = false,
}: {
  guide: Guide
  locale: Locale
  headingLevel?: 'h2' | 'h3'
  priority?: boolean
}) {
  return (
    <Link href={localePath(locale, `/panduan/${guide.slug}`)} className="group block text-ink no-underline">
      <Image
        src={guide.image}
        alt={t(guide.alt, locale)}
        width={1200}
        height={675}
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        priority={priority}
        fetchPriority={priority ? 'high' : 'auto'}
        className="block h-[220px] w-full rounded-[var(--radius-card)] object-cover"
      />
      <p className="mt-[18px] mb-2 font-mono text-xs text-accent-text uppercase">
        {t(guide.category, locale)} · {t(guidesPage.readTime, locale).replace('{n}', String(guide.readMinutes))}
      </p>
      <H className="m-0 font-display text-[21px] leading-snug font-semibold group-hover:text-accent-text">
        {t(guide.title, locale)}
      </H>
    </Link>
  )
}
