import Link from 'next/link'
import { switchLocalePath, t, type Locale } from '@/lib/i18n'
import { ui } from '@/content/ui'

interface LanguageSwitchProps {
  locale: Locale
  /** Pathname yang tampil di browser. */
  pathname: string
  className?: string
}

/** Tombol ID / EN: link ke path yang sama di locale lain. */
export function LanguageSwitch({ locale, pathname, className = 'inline-flex' }: LanguageSwitchProps) {
  const target: Locale = locale === 'id' ? 'en' : 'id'
  return (
    <Link
      href={switchLocalePath(pathname, target)}
      hrefLang={target}
      aria-label={t(ui.switchLanguage, locale)}
      className={`h-11 items-center rounded-[var(--radius-btn)] border border-[var(--hdr-chip-bd)] px-3 font-mono text-[13px] font-medium text-[var(--hdr-chip)] no-underline ${className}`}
    >
      <span className={locale === 'id' ? 'text-[var(--hdr-chip-on)]' : ''}>ID</span>
      <span aria-hidden="true">&nbsp;/&nbsp;</span>
      <span className={locale === 'en' ? 'text-[var(--hdr-chip-on)]' : ''}>EN</span>
    </Link>
  )
}
