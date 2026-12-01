import type { SpecValue } from '@/content/products'
import { intlLocale, type Locale } from './i18n'

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale[locale], { maximumFractionDigits: 2 }).format(value)
}

/** Nilai spek terpisah dari satuan, supaya satuan bisa diberi gaya berbeda. */
export function formatSpecParts(value: SpecValue, locale: Locale): { main: string; unit?: string } {
  if ('text' in value) return { main: value.text[locale] }
  if ('range' in value) {
    const [a, b] = value.range
    return { main: `${formatNumber(a, locale)}-${formatNumber(b, locale)}`, unit: value.unit?.[locale] }
  }
  const op = value.op ? `${value.op} ` : ''
  return { main: `${op}${formatNumber(value.num, locale)}`, unit: value.unit?.[locale] }
}

/** Nilai spek dalam satu string, misalnya "≥ 7.000 kkal/kg" atau "≤ 3%". */
export function formatSpec(value: SpecValue, locale: Locale): string {
  const { main, unit } = formatSpecParts(value, locale)
  if (!unit) return main
  return unit === '%' ? `${main}${unit}` : `${main} ${unit}`
}

/** Baris tabel 01 Spesifikasi: [parameter, nilai, satuan]. Dipakai halaman detail dan PDF. */
export function specTableRows(
  specs: { key: string; label: Record<Locale, string>; value: SpecValue }[],
  locale: Locale,
): { key: string; label: string; value: string; unit: string }[] {
  return specs.map((s) => {
    const { main, unit } = formatSpecParts(s.value, locale)
    return { key: s.key, label: s.label[locale], value: main, unit: unit ?? '-' }
  })
}
