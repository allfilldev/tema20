import type { Metadata } from 'next'
import { site } from '@/content/site'
import { alternatesFor, localePath, t, type Locale } from './i18n'

interface PageMeta {
  locale: Locale
  /** Path tanpa prefix locale, misalnya '/produk'. */
  path: string
  title?: string
  description: string
  /** Gambar OG khusus. Default: opengraph-image.tsx milik [locale]. */
  image?: { url: string; width: number; height: number; alt: string }
  type?: 'website' | 'article'
}

/** Metadata standar halaman: canonical, hreflang (id, en, x-default), Open Graph, Twitter. */
export function pageMetadata({ locale, path, title, description, image, type = 'website' }: PageMeta): Metadata {
  const fullTitle = title ? `${title} | ${site.name}` : `${site.name}: ${t(site.tagline, locale)}`
  return {
    ...(title ? { title } : {}),
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type,
      siteName: site.name,
      locale: locale === 'id' ? 'id_ID' : 'en_US',
      alternateLocale: locale === 'id' ? ['en_US'] : ['id_ID'],
      url: localePath(locale, path),
      title: fullTitle,
      description,
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
  }
}

/** URL absolut dari path publik. */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString()
}
