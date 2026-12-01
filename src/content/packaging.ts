import type { L } from '@/lib/i18n'
import type { SectionCopy } from './home'

export type PackagingId = 'box-1kg' | 'pouch-5kg' | 'corrugated-10kg' | 'master-box'

export interface Packaging {
  id: PackagingId
  name: L
  /** Isi dan peruntukan, tampil di Beranda. */
  detail: L
  /** Keterangan singkat di halaman detail produk. */
  short: L
  image: string
  alt: L
}

export const packagingSection: SectionCopy = {
  number: '05',
  label: { id: 'Kemasan', en: 'Packaging' },
  title: { id: 'Kemasan mengikuti pasar Anda.', en: 'Packaging that fits your market.' },
  lead: {
    id: 'Dari inner box sampai master box siap ekspor. Desain bisa memakai merek Anda.',
    en: 'From inner boxes to export-ready master boxes. Designs can carry your brand.',
  },
}

export const customPackaging = {
  title: { id: 'Kemasan custom dengan merek Anda', en: 'Custom packaging with your brand' },
  body: {
    id: 'Kami bantu desain dan produksinya, dari inner box sampai master box.',
    en: 'We help with design and production, from inner box to master box.',
  },
  productBody: {
    id: 'Desain, cetak, dan pengemasan kami bantu dari awal.',
    en: 'We handle design, printing, and packing from the start.',
  },
  label: { id: 'Custom', en: 'Custom' },
  cta: { id: 'Diskusi kemasan', en: 'Discuss packaging' },
} satisfies Record<string, L>

export const packaging: Packaging[] = [
  {
    id: 'box-1kg',
    name: { id: 'Box karton', en: 'Carton box' },
    detail: { id: '1 kg · Briket shisha', en: '1 kg · Shisha briquettes' },
    short: { id: 'Inner box 1 kg', en: '1 kg inner box' },
    image: '/images/kemasan/box-1kg.webp',
    alt: { id: 'Box karton hitam polos isi briket shisha 1 kg', en: 'Plain black 1 kg carton of shisha briquettes' },
  },
  {
    id: 'pouch-5kg',
    name: { id: 'Paper pouch', en: 'Paper pouch' },
    detail: { id: '5 kg · Briket BBQ', en: '5 kg · BBQ briquettes' },
    short: { id: 'Pouch berdiri 5 kg', en: '5 kg stand-up pouch' },
    image: '/images/kemasan/pouch-5kg.webp',
    alt: { id: 'Paper pouch polos isi briket BBQ, berdiri tegak', en: 'Plain stand-up paper pouch of BBQ briquettes' },
  },
  {
    id: 'corrugated-10kg',
    name: { id: 'Corrugated box', en: 'Corrugated box' },
    detail: { id: '10 kg · Briket BBQ', en: '10 kg · BBQ briquettes' },
    short: { id: 'Karton gelombang 10 kg', en: '10 kg corrugated carton' },
    image: '/images/kemasan/corrugated-10kg.webp',
    alt: { id: 'Corrugated box terbuka berisi briket tersusun rapi', en: 'Open corrugated box of neatly stacked briquettes' },
  },
  {
    id: 'master-box',
    name: { id: 'Master box', en: 'Master box' },
    detail: { id: '10 kg atau 10 inner box · Ekspor', en: '10 kg or 10 inner boxes · Export' },
    short: { id: '10 inner box · siap ekspor', en: '10 inner boxes · export ready' },
    image: '/images/kemasan/master-box.webp',
    alt: { id: 'Master box karton cokelat berisi 10 inner box hitam', en: 'Brown master box holding 10 black inner boxes' },
  },
]

export function getPackaging(id: PackagingId): Packaging {
  const found = packaging.find((p) => p.id === id)
  if (!found) throw new Error(`Kemasan tidak dikenal: ${id}`)
  return found
}
