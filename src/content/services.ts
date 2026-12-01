import type { L } from '@/lib/i18n'
import type { SectionCopy } from './home'

/** Id topik formulir penawaran (?topik=). */
export type TopicId = 'oem' | 'ekspor' | 'rnd' | 'kemasan' | 'sampel'

export const topicNames: Record<TopicId, L> = {
  oem: { id: 'OEM dan makloon', en: 'OEM and toll manufacturing' },
  ekspor: { id: 'Ekspor', en: 'Export' },
  rnd: { id: 'R&D formulasi', en: 'Formulation R&D' },
  kemasan: { id: 'Kemasan custom', en: 'Custom packaging' },
  sampel: { id: 'Permintaan sampel', en: 'Sample request' },
}

export function isTopicId(value: string | null | undefined): value is TopicId {
  return !!value && value in topicNames
}

export interface Service {
  id: TopicId
  letter: string
  tag: L
  title: L
  summary: L
  points: L[]
  cta: L
  image: string
  alt: L
}

export const servicesSection: SectionCopy = {
  number: '02',
  label: { id: 'Layanan', en: 'Services' },
  title: { id: 'Kami memproduksi sesuai spesifikasi Anda.', en: 'We manufacture to your specification.' },
  lead: {
    id: 'Bukan sekadar menjual stok. Formula, bentuk, kemasan, dan dokumen disiapkan mengikuti pesanan Anda.',
    en: 'Not just selling stock. Formula, shape, packaging, and documents are prepared to your order.',
  },
}

export const services: Service[] = [
  {
    id: 'oem',
    letter: 'A',
    tag: { id: 'OEM', en: 'OEM' },
    title: topicNames.oem,
    summary: {
      id: 'Produksi dengan merek Anda sendiri, dari formula sampai kemasan.',
      en: 'Production under your own brand, from formula to packaging.',
    },
    points: [
      { id: 'Merek dan kemasan milik Anda', en: 'Your brand and packaging' },
      { id: 'Formula dan bentuk sesuai pesanan', en: 'Formula and shape made to order' },
      { id: 'MOQ menyesuaikan produk', en: 'MOQ depends on the product' },
    ],
    cta: { id: 'Diskusikan OEM', en: 'Discuss OEM' },
    image: '/images/layanan/oem.webp',
    alt: { id: 'Tangan bersarung menata briket ke dalam kotak di meja pengemasan', en: 'Gloved hands packing briquettes into boxes' },
  },
  {
    id: 'ekspor',
    letter: 'B',
    tag: { id: 'Ekspor', en: 'Export' },
    title: topicNames.ekspor,
    summary: {
      id: 'Pengiriman ke luar negeri dengan spesifikasi dan dokumen yang jelas.',
      en: 'International shipping with clear specifications and documents.',
    },
    points: [
      { id: 'Spesifikasi tertulis di kontrak', en: 'Specifications written into the contract' },
      { id: 'Hasil uji lab per batch', en: 'Lab results for every batch' },
      { id: 'Dokumen mengikuti negara tujuan', en: 'Documents per destination country' },
    ],
    cta: { id: 'Diskusikan ekspor', en: 'Discuss export' },
    image: '/images/layanan/ekspor.webp',
    alt: { id: 'Palet master box di depan kontainer pengiriman di pelabuhan', en: 'Pallets of master boxes in front of a shipping container at port' },
  },
  {
    id: 'rnd',
    letter: 'C',
    tag: { id: 'R&D', en: 'R&D' },
    title: topicNames.rnd,
    summary: {
      id: 'Uji formula sebelum produksi supaya hasilnya sesuai target pasar Anda.',
      en: 'Test formulas before production so the result fits your target market.',
    },
    points: [
      { id: 'Atur kalor, abu, dan durasi bakar', en: 'Tune heat, ash, and burn time' },
      { id: 'Sampel uji sebelum produksi', en: 'Test samples before production' },
      { id: 'Bentuk dan ukuran custom', en: 'Custom shapes and sizes' },
    ],
    cta: { id: 'Diskusikan formula', en: 'Discuss a formula' },
    image: '/images/layanan/rnd.webp',
    alt: { id: 'Sampel briket berbagai bentuk berjajar di meja riset', en: 'Briquette samples of various shapes lined up on a research bench' },
  },
]
