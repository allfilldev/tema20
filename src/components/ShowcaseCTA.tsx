'use client'

import { useEffect, useState } from 'react'
import { t, type Locale } from '@/lib/i18n'
import { site } from '@/content/site'
import { ui } from '@/content/ui'

const STORAGE_KEY = 'nyala-showcase-hidden'

/** CTA mengambang All Fill Dev: pengunjung tema bisa langsung chat untuk pesan website serupa. */
export function ShowcaseCTA({ locale }: { locale: Locale }) {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') setHidden(true)
    } catch {
      // Storage diblokir: tetap tampil.
    }
  }, [])

  if (hidden) return null

  const s = ui.showcase
  const href = `https://wa.me/${site.studio.whatsapp}?text=${encodeURIComponent(t(s.message, locale))}`

  const hide = () => {
    setHidden(true)
    try {
      sessionStorage.setItem(STORAGE_KEY, '1')
    } catch {
      // Abaikan.
    }
  }

  return (
    <aside className="fixed right-4 bottom-4 z-40 flex items-center gap-1 sm:right-6 sm:bottom-6" aria-label={t(s.label, locale)}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${t(s.label, locale)} ${t(s.sub, locale)}`}
        className="flex items-center gap-3 rounded-full bg-ink p-2 text-white sm:pr-5 no-underline shadow-lg shadow-black/25 ring-1 ring-white/10 transition-transform hover:-translate-y-0.5"
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
          <span aria-hidden="true" className="wa-ring absolute inset-0 rounded-full bg-accent" />
          <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
            </svg>
          </span>
        </span>
        <span aria-hidden="true" className="hidden flex-col leading-tight sm:flex">
          <span className="text-sm font-semibold">{t(s.label, locale)}</span>
          <span className="font-mono text-[11px] text-white/70">{t(s.sub, locale)}</span>
        </span>
      </a>
      <button
        type="button"
        onClick={hide}
        aria-label={t(s.dismiss, locale)}
        className="hidden h-11 w-11 items-center justify-center rounded-full bg-white/90 sm:flex text-body shadow-md ring-1 ring-line hover:text-ink"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </aside>
  )
}
