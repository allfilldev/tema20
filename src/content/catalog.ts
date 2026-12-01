import type { L } from '@/lib/i18n'
import type { Category } from './products'

export type CategoryFilter = 'semua' | Category

export interface CategoryInfo {
  id: CategoryFilter
  /** Label tab filter. */
  label: L
  /** Label panjang, dipakai di footer dan breadcrumb. */
  longLabel: L
  /** Label pendek di kartu produk, misalnya "BRIKET · NY-BR-01". */
  short: L
}

export const categories: CategoryInfo[] = [
  {
    id: 'semua',
    label: { id: 'Semua', en: 'All' },
    longLabel: { id: 'Semua produk', en: 'All products' },
    short: { id: 'Semua', en: 'All' },
  },
  {
    id: 'briket',
    label: { id: 'Briket', en: 'Briquettes' },
    longLabel: { id: 'Briket', en: 'Briquettes' },
    short: { id: 'Briket', en: 'Briquette' },
  },
  {
    id: 'arang',
    label: { id: 'Arang', en: 'Charcoal' },
    longLabel: { id: 'Arang batok', en: 'Shell charcoal' },
    short: { id: 'Arang', en: 'Charcoal' },
  },
  {
    id: 'kopra',
    label: { id: 'Kopra', en: 'Copra' },
    longLabel: { id: 'Kopra', en: 'Copra' },
    short: { id: 'Kopra', en: 'Copra' },
  },
  {
    id: 'olahan',
    label: { id: 'Olahan kelapa', en: 'Coconut products' },
    longLabel: { id: 'Olahan kelapa', en: 'Coconut products' },
    short: { id: 'Olahan', en: 'Coconut' },
  },
]

/** Halaman /produk. */
export const catalogPage = {
  label: { id: 'Katalog', en: 'Catalog' },
  count: { id: '{n} produk', en: '{n} products' },
  title: { id: 'Semua produk Nyala.', en: 'All Nyala products.' },
  lead: {
    id: 'Briket, arang batok, kopra, dan olahan kelapa. Angka spek adalah acuan; nilai final mengikuti hasil uji lab per batch.',
    en: 'Briquettes, shell charcoal, copra, and coconut products. Spec figures are references; final values follow per-batch lab results.',
  },
  metaDescription: {
    id: 'Katalog 11 produk Nyala: briket shisha dan BBQ, arang batok, kopra, dan olahan kelapa, lengkap dengan spesifikasi acuan.',
    en: 'Catalog of 11 Nyala products: shisha and BBQ briquettes, shell charcoal, copra, and coconut products, with reference specs.',
  },
  cta: {
    title: { id: 'Belum menemukan spesifikasi yang pas?', en: 'Not finding the right specification?' },
    lead: {
      id: 'Formula, bentuk, dan kemasan bisa dibuat sesuai pesanan lewat OEM dan R&D formulasi.',
      en: 'Formula, shape, and packaging can be made to order through OEM and formulation R&D.',
    },
  },
}

export function getCategory(id: CategoryFilter): CategoryInfo {
  return categories.find((c) => c.id === id) ?? categories[0]
}

export function isCategoryFilter(value: string | null | undefined): value is CategoryFilter {
  return categories.some((c) => c.id === value)
}
