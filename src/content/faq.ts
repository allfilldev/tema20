import type { L } from '@/lib/i18n'
import type { SectionCopy } from './home'

export interface FaqItem {
  q: L
  a: L
}

export const faqSection: SectionCopy = {
  number: '07',
  label: { id: 'FAQ', en: 'FAQ' },
  title: { id: 'Pertanyaan komersial.', en: 'Commercial questions.' },
  lead: {
    id: 'Belum terjawab? Tanyakan langsung, kami balas pada jam kerja.',
    en: 'Still have questions? Ask us directly, we reply during business hours.',
  },
}

export const faq: FaqItem[] = [
  {
    q: { id: 'Berapa MOQ-nya?', en: 'What is the MOQ?' },
    a: {
      id: 'MOQ berbeda per produk dan tujuan pengiriman. Sebutkan produk dan volume, kami kirim angka pastinya.',
      en: 'MOQ varies by product and destination. Tell us the product and volume and we will send exact figures.',
    },
  },
  {
    q: { id: 'Kenapa harga tidak dicantumkan?', en: 'Why are prices not listed?' },
    a: {
      id: 'Harga bergantung pada grade, volume, kemasan, dan tujuan. Penawaran tertulis dikirim setelah diskusi awal.',
      en: 'Prices depend on grade, volume, packaging, and destination. A written quotation follows the initial discussion.',
    },
  },
  {
    q: { id: 'Dokumen apa yang disediakan untuk ekspor?', en: 'What export documents do you provide?' },
    a: {
      id: 'Kontrak dengan spesifikasi tertulis dan hasil uji lab. Dokumen tambahan mengikuti negara tujuan.',
      en: 'A contract with written specifications and lab results. Additional documents follow the destination country.',
    },
  },
  {
    q: { id: 'Bisa memakai merek sendiri?', en: 'Can I use my own brand?' },
    a: {
      id: 'Bisa, lewat OEM atau makloon, termasuk formula dan kemasan custom.',
      en: 'Yes, through OEM or toll manufacturing, including custom formulas and packaging.',
    },
  },
  {
    q: { id: 'Melayani pengiriman dalam negeri?', en: 'Do you ship within Indonesia?' },
    a: {
      id: 'Ya, ke kota di seluruh Indonesia. Ongkos kirim disepakati di penawaran.',
      en: 'Yes, to cities across Indonesia. Shipping costs are agreed in the quotation.',
    },
  },
  {
    q: { id: 'Bisa minta sampel dulu?', en: 'Can I get a sample first?' },
    a: {
      id: 'Bisa. Sampel dikirim dan disetujui sebelum produksi massal.',
      en: 'Yes. Samples are shipped and approved before mass production.',
    },
  },
]
