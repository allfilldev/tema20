'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ui } from '@/content/ui'
import { localePath, stripLocale, t } from '@/lib/i18n'

/** Halaman 404 bermerek. Locale dibaca dari path karena not-found tidak menerima params. */
export default function NotFound() {
  const { locale } = stripLocale(usePathname() || '/')
  const n = ui.notFound
  return (
    <section className="flex min-h-[70vh] items-center bg-surface py-24">
      <div className="wrap">
        <p className="eyebrow mb-4 flex items-center gap-2.5 text-accent-text">
          <span aria-hidden="true" className="h-2.5 w-2.5 bg-accent" />
          {t(n.code, locale)}
        </p>
        <h1 className="h1-display m-0 max-w-[720px]">{t(n.title, locale)}</h1>
        <p className="mt-6 mb-0 max-w-[560px] text-lg leading-relaxed text-body">{t(n.body, locale)}</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href={localePath(locale, '/')}
            className="inline-flex h-[52px] items-center rounded-[var(--radius-btn)] bg-accent px-6 font-semibold text-ink no-underline hover:bg-accent-hover"
          >
            {t(n.home, locale)}
          </Link>
          <Link
            href={localePath(locale, '/produk')}
            className="inline-flex h-[52px] items-center rounded-[var(--radius-btn)] border border-ink px-6 font-semibold text-ink no-underline hover:bg-ink hover:text-white"
          >
            {t(n.catalog, locale)}
          </Link>
        </div>
      </div>
    </section>
  )
}
