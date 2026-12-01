import type { MetadataRoute } from 'next'
import { guides } from '@/content/guides'
import { products } from '@/content/products'
import { localePath, locales } from '@/lib/i18n'
import { absoluteUrl } from '@/lib/seo'

export const dynamic = 'force-static'

/** Semua route halaman di kedua locale, masing-masing dengan alternatif bahasanya. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths: { path: string; priority: number; changeFrequency: 'monthly' | 'yearly' }[] = [
    { path: '/', priority: 1, changeFrequency: 'monthly' },
    { path: '/produk', priority: 0.9, changeFrequency: 'monthly' },
    ...products.map((p) => ({ path: `/produk/${p.slug}`, priority: 0.8, changeFrequency: 'monthly' as const })),
    { path: '/panduan', priority: 0.6, changeFrequency: 'monthly' },
    ...guides.map((g) => ({ path: `/panduan/${g.slug}`, priority: 0.5, changeFrequency: 'yearly' as const })),
  ]
  const lastModified = new Date()

  return paths.flatMap(({ path, priority, changeFrequency }) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified,
      changeFrequency,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(localePath(l, path))])),
      },
    })),
  )
}
