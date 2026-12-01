'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { localePath, stripLocale, t, type Locale } from '@/lib/i18n'
import { nav, ui } from '@/content/ui'
import { Logo } from './Logo'
import { LanguageSwitch } from './LanguageSwitch'

export type HeaderTone = 'light' | 'dark' | 'clear'

interface HeaderProps {
  locale: Locale
  /** Tone di halaman selain Beranda. */
  tone?: HeaderTone
}

/**
 * Header sticky dengan 3 tone. Di Beranda: dark transparan di atas hero (#hero),
 * berubah light setelah hero lewat. Di bawah 1024 px nav menjadi drawer.
 */
export function Header({ locale, tone = 'light' }: HeaderProps) {
  const pathname = usePathname() || '/'
  const isHome = stripLocale(pathname).path === '/'
  const [overHero, setOverHero] = useState(isHome)
  const [open, setOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const drawer = useRef<HTMLDivElement>(null)

  // Tone mengikuti posisi hero di Beranda.
  useEffect(() => {
    if (!isHome) {
      setOverHero(false)
      return
    }
    const hero = document.getElementById('hero')
    if (!hero) {
      setOverHero(false)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => setOverHero(entry.isIntersecting),
      { rootMargin: '-72px 0px 0px 0px', threshold: 0 },
    )
    observer.observe(hero)
    return () => observer.disconnect()
  }, [isHome])

  const close = useCallback((restoreFocus = true) => {
    setOpen(false)
    if (restoreFocus) menuButton.current?.focus()
  }, [])

  // Drawer: kunci scroll, Esc menutup, fokus ke link pertama.
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    drawer.current?.querySelector<HTMLElement>('a, button')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    const onResize = () => {
      if (window.matchMedia('(min-width: 64rem)').matches) close(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = overflow
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open, close])

  const currentTone: HeaderTone = open ? 'light' : isHome ? (overHero ? 'dark' : 'light') : tone

  return (
    <header
      data-tone={currentTone}
      className={`site-header z-50 w-full ${isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'}`}
    >
      <div className="wrap flex min-h-[72px] items-center justify-between gap-x-8 gap-y-4">
        <Link
          href={localePath(locale, '/')}
          aria-label={t(ui.homeLabel, locale)}
          className="flex items-center py-2 text-[var(--hdr-logo)]"
        >
          <Logo className="h-10 w-[58px]" />
        </Link>

        <nav aria-label={t(ui.mainMenu, locale)} className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className="py-3 text-[15px] font-medium text-[var(--hdr-fg)] no-underline hover:opacity-70"
            >
              {t(item.label, locale)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <LanguageSwitch locale={locale} pathname={pathname} className="hidden sm:inline-flex" />
          <Link
            href={localePath(locale, '/#penawaran')}
            className="hidden h-11 items-center rounded-[var(--radius-btn)] bg-accent px-5 text-[15px] font-semibold text-ink no-underline transition-colors hover:bg-accent-hover sm:inline-flex"
          >
            {t(ui.requestQuote, locale)}
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-btn)] border border-[var(--hdr-chip-bd)] text-[var(--hdr-fg)] lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            aria-label={t(open ? ui.closeMenu : ui.openMenu, locale)}
            onClick={() => (open ? close() : setOpen(true))}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-drawer"
          ref={drawer}
          className="fixed inset-x-0 top-[73px] bottom-0 overflow-y-auto border-t border-line bg-white lg:hidden"
        >
          <nav aria-label={t(ui.mainMenu, locale)} className="wrap flex flex-col py-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                onClick={() => close(false)}
                className="flex min-h-14 items-center border-b border-line font-display text-2xl font-semibold text-ink no-underline"
              >
                {t(item.label, locale)}
              </Link>
            ))}
          </nav>
          <div className="wrap flex flex-wrap items-center gap-4 pb-10">
            <Link
              href={localePath(locale, '/#penawaran')}
              onClick={() => close(false)}
              className="inline-flex h-[52px] flex-1 items-center justify-center rounded-[var(--radius-btn)] bg-accent px-6 font-semibold text-ink no-underline"
            >
              {t(ui.requestQuote, locale)}
            </Link>
            <LanguageSwitch locale={locale} pathname={pathname} />
          </div>
        </div>
      )}
    </header>
  )
}
