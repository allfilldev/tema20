import type { L } from '@/lib/i18n'
import type { SpecRow } from './products'
import { ge, le, range, row, unit } from './specs'

export interface SectionCopy {
  number: string
  label: L
  title: L
  lead?: L
}

export const hero = {
  eyebrow: { id: 'Pabrik arang dan olahan kelapa', en: 'Coconut charcoal and coconut products' },
  title: {
    id: 'Briket kelapa dengan spesifikasi yang tertulis di kontrak.',
    en: 'Coconut briquettes with specs written into the contract.',
  },
  lead: {
    id: 'Nyala memproduksi briket, arang batok, kopra, dan olahan kelapa untuk pembeli grosir, distributor, dan klien OEM.',
    en: 'Nyala manufactures briquettes, shell charcoal, copra, and coconut products for wholesale buyers, distributors, and OEM clients.',
  },
  image: '/images/hero/hero-bara.webp',
  stats: [
    row('calorific', ge(7000, unit.kcal)),
    row('ash', le(3, unit.pct)),
    row('moisture', le(8, unit.pct)),
    {
      key: 'size',
      label: { id: 'Ukuran kubus · acuan grade ekspor', en: 'Cube size · export grade reference' },
      value: range(22, 28, unit.mm),
    },
  ] satisfies SpecRow[],
} satisfies Record<string, unknown>

export const catalogSection: SectionCopy & { viewAll: L } = {
  number: '01',
  label: { id: 'Katalog', en: 'Catalog' },
  title: { id: 'Empat lini produk dari satu kelapa.', en: 'Four product lines from one coconut.' },
  lead: {
    id: 'Batok menjadi arang dan briket, daging menjadi kopra, nira menjadi cuka. Sampel tersedia sebelum kontrak.',
    en: 'Shell becomes charcoal and briquettes, meat becomes copra, sap becomes vinegar. Samples are available before contract.',
  },
  viewAll: { id: 'Lihat {n} produk lengkap', en: 'View all {n} products' },
}

export const guidesSection: SectionCopy & { all: L } = {
  number: '06',
  label: { id: 'Panduan', en: 'Guides' },
  title: { id: 'Panduan untuk pembeli.', en: 'Guides for buyers.' },
  all: { id: 'Semua artikel', en: 'All articles' },
}

export const officeSection: SectionCopy & {
  labels: { address: L; hours: L; whatsapp: L; email: L }
  openMaps: L
  mapTitle: L
} = {
  number: '08',
  label: { id: 'Kantor', en: 'Office' },
  title: { id: 'Kunjungi kantor kami.', en: 'Visit our office.' },
  labels: {
    address: { id: 'Alamat', en: 'Address' },
    hours: { id: 'Jam', en: 'Hours' },
    whatsapp: { id: 'WhatsApp', en: 'WhatsApp' },
    email: { id: 'Email', en: 'Email' },
  },
  openMaps: { id: 'Buka di Google Maps', en: 'Open in Google Maps' },
  mapTitle: { id: 'Peta lokasi kantor Nyala', en: 'Map of the Nyala office' },
}

export const quoteSection: SectionCopy = {
  number: '09',
  label: { id: 'Penawaran', en: 'Quote' },
  title: { id: 'Sebutkan produk, mutu, jumlah, dan kemasan.', en: 'Tell us the product, grade, quantity, and packaging.' },
  lead: {
    id: 'Pesan langsung masuk ke WhatsApp kami dan dibalas pada jam kerja. Makin lengkap isinya, makin cepat penawaran tertulis kami kirim.',
    en: 'Your message goes straight to our WhatsApp and is answered during business hours. The more complete it is, the faster we send a written quotation.',
  },
}
