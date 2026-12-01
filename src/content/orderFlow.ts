import type { L } from '@/lib/i18n'
import type { SectionCopy } from './home'

export interface OrderStep {
  title: L
  body: L
  duration?: L
}

export const orderFlowSection: SectionCopy & { afterDp: L; cta: L } = {
  number: '03',
  label: { id: 'Alur order', en: 'Order flow' },
  title: { id: 'Dari diskusi awal sampai barang berangkat.', en: 'From first call to shipment.' },
  lead: {
    id: 'Pesanan domestik dan ekspor memakai alur yang sama, jadi Anda tahu persis sedang di tahap mana.',
    en: 'Domestic and export orders follow the same flow, so you always know which stage you are in.',
  },
  afterDp: {
    id: 'Setelah DP: produksi dan pengiriman, durasinya mengikuti jumlah pesanan.',
    en: 'After the down payment: production and shipping, timed to the order quantity.',
  },
  cta: { id: 'Mulai diskusi', en: 'Start a conversation' },
}

export const orderSteps: OrderStep[] = [
  {
    title: { id: 'Diskusi awal', en: 'Initial discussion' },
    body: { id: 'Kebutuhan, volume, dan spesifikasi target.', en: 'Needs, volume, and target specifications.' },
  },
  {
    title: { id: 'Surat minat', en: 'Letter of intent' },
    body: { id: 'Pernyataan minat resmi dari pembeli.', en: 'A formal statement of interest from the buyer.' },
    duration: { id: 'Admin 3-5 hari kerja', en: 'Admin 3-5 working days' },
  },
  {
    title: { id: 'Penawaran', en: 'Quotation' },
    body: { id: 'Harga, mutu, dan syarat pengiriman tertulis.', en: 'Price, quality, and shipping terms in writing.' },
  },
  {
    title: { id: 'PO pembeli', en: 'Buyer PO' },
    body: { id: 'Purchase order diterbitkan pembeli.', en: 'The buyer issues a purchase order.' },
  },
  {
    title: { id: 'Sampel dan approval', en: 'Sample and approval' },
    body: { id: 'Sampel disetujui sebelum produksi massal.', en: 'Samples are approved before mass production.' },
    duration: { id: 'Sampling 3 hari kerja', en: 'Sampling 3 working days' },
  },
  {
    title: { id: 'Kontrak dan DP', en: 'Contract and down payment' },
    body: { id: 'Perjanjian kerja sama dan invoice uang muka.', en: 'Cooperation agreement and down payment invoice.' },
  },
]
