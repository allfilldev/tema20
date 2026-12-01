import { localePath, type Locale } from './i18n'

export interface QuotePrefill {
  produk?: string
  grade?: string | null
  ukuran?: string | number | null
  topik?: string
}

/** Link ke formulir penawaran Beranda dengan query prefill. */
export function quoteHref(locale: Locale, prefill: QuotePrefill = {}): string {
  const params = new URLSearchParams()
  for (const [key, value] of Object.entries(prefill)) {
    if (value != null && String(value) !== '') params.set(key, String(value))
  }
  const qs = params.toString()
  return localePath(locale, `/${qs ? `?${qs}` : ''}#penawaran`)
}
