import Image from 'next/image'
import type { Packaging } from '@/content/packaging'
import { t, type Locale } from '@/lib/i18n'

interface PackagingCardProps {
  item: Packaging
  locale: Locale
  /** `home`: isi + peruntukan. `product`: keterangan singkat. */
  variant?: 'home' | 'product'
}

export function PackagingCard({ item, locale, variant = 'home' }: PackagingCardProps) {
  return (
    <div className="rounded-[var(--radius-card)] border border-line bg-white p-3">
      <Image
        src={item.image}
        alt={t(item.alt, locale)}
        width={800}
        height={800}
        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
        className="block h-60 w-full rounded-[var(--radius-card)] object-cover"
      />
      <div className="px-2 pt-4 pb-2">
        <h3 className="m-0 text-lg font-semibold">{t(item.name, locale)}</h3>
        <p className="mt-1.5 mb-0 font-mono text-[13px] text-muted">
          {t(variant === 'home' ? item.detail : item.short, locale)}
        </p>
      </div>
    </div>
  )
}
