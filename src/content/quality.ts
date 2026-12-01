import type { L } from '@/lib/i18n'
import type { SectionCopy } from './home'
import type { SpecValue } from './products'
import { ge, le } from './specs'

export const qualitySection: SectionCopy & {
  points: L[]
  image: string
  alt: L
  table: {
    title: L
    product: L
    /** SKU yang PDF-nya diunduh dari tabel acuan. */
    pdfSku: string
    columns: { parameter: L; export: L; domestic: L }
    note: L
    download: L
  }
} = {
  number: '04',
  label: { id: 'Mutu', en: 'Quality' },
  title: { id: 'Mutu yang bisa diperiksa, bukan sekadar dijanjikan.', en: 'Quality you can verify, not just a promise.' },
  lead: {
    id: 'Angka mutu diuji di laboratorium, disepakati lewat sampel, lalu ditulis di kontrak.',
    en: 'Quality figures are lab tested, agreed through samples, then written into the contract.',
  },
  points: [
    { id: 'Uji kalor, abu, dan air di awal kontrak', en: 'Calorific, ash, and moisture tests at contract start' },
    { id: 'Sampel disetujui pembeli sebelum produksi massal', en: 'Buyer approves samples before mass production' },
    { id: 'Spesifikasi tertulis di kontrak, bukan lisan', en: 'Specifications in the contract, not verbal' },
    { id: 'Cek kemasan dan jumlah sebelum kontainer dimuat', en: 'Packaging and count checked before container loading' },
  ],
  image: '/images/mutu/uji-lab.webp',
  alt: { id: 'Teknisi menguji sampel briket di laboratorium', en: 'Technician testing briquette samples in the lab' },
  table: {
    title: { id: 'Lembar spesifikasi acuan', en: 'Reference spec sheet' },
    product: { id: 'Briket shisha', en: 'Shisha briquette' },
    pdfSku: 'NY-BR-01',
    columns: {
      parameter: { id: 'Parameter', en: 'Parameter' },
      export: { id: 'Grade ekspor', en: 'Export grade' },
      domestic: { id: 'Grade domestik', en: 'Domestic grade' },
    },
    note: {
      id: 'Angka acuan. Nilai final mengikuti hasil uji lab per batch dan tertulis di kontrak.',
      en: 'Reference figures. Final values follow per-batch lab results and are written into the contract.',
    },
    download: { id: 'Unduh lembar spesifikasi (PDF)', en: 'Download spec sheet (PDF)' },
  },
}

export interface ReferenceRow {
  label: L
  export: SpecValue
  domestic: SpecValue
}

/** Tabel acuan briket shisha. Satuan ada di label, jadi nilainya tanpa satuan. */
export const referenceTable: ReferenceRow[] = [
  { label: { id: 'Nilai kalor (kkal/kg)', en: 'Calorific value (kcal/kg)' }, export: ge(7000), domestic: ge(6000) },
  { label: { id: 'Kadar abu (%)', en: 'Ash content (%)' }, export: le(3), domestic: le(5) },
  { label: { id: 'Kadar air (%)', en: 'Moisture (%)' }, export: le(8), domestic: le(10) },
  { label: { id: 'Karbon terikat (%)', en: 'Fixed carbon (%)' }, export: ge(75), domestic: ge(70) },
  { label: { id: 'Zat terbang (%)', en: 'Volatile matter (%)' }, export: le(20), domestic: le(25) },
  { label: { id: 'Benda asing (%)', en: 'Foreign matter (%)' }, export: le(1), domestic: le(2) },
]
