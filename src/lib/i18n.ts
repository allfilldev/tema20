export const locales = ['id', 'en'] as const
export type Locale = (typeof locales)[number]
export type L<T = string> = Record<Locale, T>

export const defaultLocale: Locale = 'id'

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** Ambil teks sesuai locale. */
export function t<T>(value: L<T>, locale: Locale): T {
  return value[locale]
}

/**
 * Bangun path publik untuk locale. ID di root tanpa prefix, EN di bawah /en.
 * `path` boleh membawa query dan hash, misalnya '/#katalog' atau '/produk?kategori=arang'.
 */
export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (locale === 'id') return clean
  if (clean === '/') return '/en'
  if (clean.startsWith('/#') || clean.startsWith('/?')) return `/en${clean.slice(1)}`
  return `/en${clean}`
}

/** Path tanpa prefix locale, dari pathname yang tampil di browser. */
export function stripLocale(pathname: string): { locale: Locale; path: string } {
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return { locale: 'en', path: pathname.slice(3) || '/' }
  }
  // Saat prerender, pathname bisa berupa path internal hasil rewrite (/id/...).
  if (pathname === '/id' || pathname.startsWith('/id/')) {
    return { locale: 'id', path: pathname.slice(3) || '/' }
  }
  return { locale: 'id', path: pathname || '/' }
}

/** Path yang sama di locale lain, untuk tombol ID / EN. */
export function switchLocalePath(pathname: string, target: Locale): string {
  return localePath(target, stripLocale(pathname).path)
}

/** Nilai `alternates` untuk generateMetadata (hreflang + canonical). */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: localePath(locale, path),
    languages: {
      id: localePath('id', path),
      en: localePath('en', path),
      'x-default': localePath('id', path),
    },
  }
}

export const intlLocale: L = { id: 'id-ID', en: 'en-US' }
