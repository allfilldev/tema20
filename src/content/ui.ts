import type { L } from '@/lib/i18n'

export interface NavItem {
  label: L
  /** Path tanpa prefix locale. */
  href: string
}

export const nav: NavItem[] = [
  { label: { id: 'Produk', en: 'Products' }, href: '/#katalog' },
  { label: { id: 'Layanan', en: 'Services' }, href: '/#layanan' },
  { label: { id: 'Mutu', en: 'Quality' }, href: '/#mutu' },
  { label: { id: 'Kemasan', en: 'Packaging' }, href: '/#kemasan' },
  { label: { id: 'FAQ', en: 'FAQ' }, href: '/#faq' },
  { label: { id: 'Kontak', en: 'Contact' }, href: '/#kontak' },
]

export const ui = {
  skipToContent: { id: 'Lompat ke konten', en: 'Skip to content' },
  homeLabel: { id: 'Nyala, ke beranda', en: 'Nyala, go to home' },
  mainMenu: { id: 'Menu utama', en: 'Main menu' },
  openMenu: { id: 'Buka menu', en: 'Open menu' },
  closeMenu: { id: 'Tutup menu', en: 'Close menu' },
  switchLanguage: { id: 'Ganti bahasa ke English', en: 'Switch language to Bahasa Indonesia' },
  requestQuote: { id: 'Minta penawaran', en: 'Request a quote' },
  viewCatalog: { id: 'Lihat katalog', en: 'View catalog' },
  askWhatsApp: { id: 'Tanya via WhatsApp', en: 'Ask on WhatsApp' },
  viewSpecs: { id: 'Lihat spesifikasi', en: 'View specifications' },
  downloadSpecPdf: { id: 'Unduh PDF spesifikasi', en: 'Download spec sheet PDF' },
  footer: {
    products: { id: 'Produk', en: 'Products' },
    company: { id: 'Perusahaan', en: 'Company' },
    contact: { id: 'Kontak', en: 'Contact' },
    services: { id: 'Layanan', en: 'Services' },
    quality: { id: 'Mutu', en: 'Quality' },
    packaging: { id: 'Kemasan', en: 'Packaging' },
    guides: { id: 'Panduan', en: 'Guides' },
    faq: { id: 'FAQ', en: 'FAQ' },
    rights: { id: 'Hak cipta dilindungi.', en: 'All rights reserved.' },
    credit: { id: 'Tema demo oleh All Fill Dev', en: 'Demo theme by All Fill Dev' },
  },
  catalogTabs: { id: 'Filter kategori produk', en: 'Filter products by category' },
  noProducts: { id: 'Belum ada produk di kategori ini.', en: 'No products in this category yet.' },
  quote: {
    formTitle: { id: 'Formulir penawaran', en: 'Quote form' },
    name: { id: 'Nama / perusahaan', en: 'Name / company' },
    product: { id: 'Produk', en: 'Product' },
    productPlaceholder: { id: 'Pilih produk', en: 'Choose a product' },
    grade: { id: 'Grade', en: 'Grade' },
    gradeUnknown: { id: 'Belum tahu', en: 'Not sure yet' },
    size: { id: 'Ukuran (mm)', en: 'Size (mm)' },
    sizeAny: { id: 'Belum tahu', en: 'Not sure yet' },
    quantity: { id: 'Jumlah', en: 'Quantity' },
    quantityPlaceholder: { id: 'contoh: 5 ton per bulan', en: 'e.g. 5 tons per month' },
    packaging: { id: 'Kemasan', en: 'Packaging' },
    packagingPlaceholder: { id: 'contoh: master box 10 kg, merek sendiri', en: 'e.g. 10 kg master box, own brand' },
    notes: { id: 'Catatan', en: 'Notes' },
    topic: { id: 'Topik', en: 'Topic' },
    removeTopic: { id: 'Hapus topik', en: 'Remove topic' },
    required: { id: 'wajib', en: 'required' },
    submit: { id: 'Kirim lewat WhatsApp', en: 'Send via WhatsApp' },
    footnote: { id: 'Tanpa akun, langsung ke WhatsApp', en: 'No account needed, straight to WhatsApp' },
    errors: {
      name: { id: 'Isi nama atau nama perusahaan.', en: 'Enter your name or company name.' },
      product: { id: 'Pilih produk yang ingin ditawarkan.', en: 'Choose the product you need.' },
      quantity: { id: 'Isi perkiraan jumlah pesanan.', en: 'Enter an estimated order quantity.' },
      summary: { id: 'Lengkapi kolom yang ditandai.', en: 'Please complete the highlighted fields.' },
    },
    /** Label pesan WhatsApp. */
    msg: {
      greeting: { id: 'Halo Nyala, saya ingin minta penawaran.', en: 'Hello Nyala, I would like to request a quote.' },
      name: { id: 'Nama/Perusahaan', en: 'Name/Company' },
      topic: { id: 'Topik', en: 'Topic' },
      product: { id: 'Produk', en: 'Product' },
      grade: { id: 'Grade', en: 'Grade' },
      size: { id: 'Ukuran', en: 'Size' },
      quantity: { id: 'Jumlah', en: 'Quantity' },
      packaging: { id: 'Kemasan', en: 'Packaging' },
      notes: { id: 'Catatan', en: 'Notes' },
    },
  },
  breadcrumb: {
    label: { id: 'Breadcrumb', en: 'Breadcrumb' },
    home: { id: 'Beranda', en: 'Home' },
    catalog: { id: 'Katalog', en: 'Catalog' },
    guides: { id: 'Panduan', en: 'Guides' },
  },
  product: {
    grade: { id: 'Grade', en: 'Grade' },
    size: { id: 'Ukuran (mm)', en: 'Size (mm)' },
    moq: { id: 'Minimum order', en: 'Minimum order' },
    marketplace: { id: 'Pembelian eceran tersedia di marketplace', en: 'Retail purchase available on marketplace' },
    galleryThumb: { id: 'Tampilkan foto: {alt}', en: 'Show photo: {alt}' },
    specs: {
      label: { id: 'Spesifikasi', en: 'Specifications' },
      title: { id: 'Lembar spesifikasi acuan.', en: 'Reference spec sheet.' },
      parameter: { id: 'Parameter', en: 'Parameter' },
      value: { id: 'Nilai acuan', en: 'Reference value' },
      unit: { id: 'Satuan', en: 'Unit' },
    },
    grades: {
      label: { id: 'Grade', en: 'Grades' },
      title: { id: 'Pilih grade sesuai pasar Anda.', en: 'Choose the grade for your market.' },
      lead: {
        id: 'Spesifikasi khusus di luar tabel bisa dibuat lewat R&D formulasi.',
        en: 'Specifications outside this table can be developed through formulation R&D.',
      },
      fit: { id: 'Cocok untuk', en: 'Best for' },
    },
    packaging: {
      label: { id: 'Kemasan', en: 'Packaging' },
      title: { id: 'Kemasan untuk produk ini.', en: 'Packaging for this product.' },
    },
    faq: {
      label: { id: 'Tanya jawab', en: 'Q&A' },
      title: { id: 'Tanya jawab {product}.', en: '{product} Q&A.' },
    },
    related: { id: 'Produk serupa', en: 'Similar products' },
    viewCatalog: { id: 'Lihat katalog', en: 'View catalog' },
    cta: {
      label: { id: 'Penawaran', en: 'Quote' },
      title: { id: 'Minta penawaran {product}.', en: 'Request a quote for {product}.' },
      lead: {
        id: 'Sebutkan grade, ukuran, jumlah, dan kemasan. Penawaran tertulis kami kirim setelah diskusi awal.',
        en: 'Tell us the grade, size, quantity, and packaging. We send a written quotation after the initial discussion.',
      },
      form: { id: 'Isi formulir penawaran', en: 'Fill in the quote form' },
      whatsapp: { id: 'WhatsApp', en: 'WhatsApp' },
    },
  },
  notFound: {
    code: { id: 'Galat 404', en: 'Error 404' },
    title: { id: 'Halaman tidak ditemukan.', en: 'Page not found.' },
    body: {
      id: 'Alamat yang Anda buka tidak ada atau sudah dipindahkan. Coba mulai dari beranda atau katalog produk.',
      en: 'The address you opened does not exist or has moved. Try starting from the home page or the product catalog.',
    },
    home: { id: 'Ke beranda', en: 'Go to home' },
    catalog: { id: 'Lihat katalog', en: 'View catalog' },
  },
  askMessage: {
    general: { id: 'Halo Nyala, saya ingin bertanya.', en: 'Hello Nyala, I have a question.' },
    product: { id: 'Halo Nyala, saya ingin bertanya tentang {product}.', en: 'Hello Nyala, I have a question about {product}.' },
  },
  showcase: {
    label: { id: 'Mau website seperti ini?', en: 'Want a website like this?' },
    sub: { id: 'Chat All Fill Dev', en: 'Chat with All Fill Dev' },
    dismiss: { id: 'Sembunyikan', en: 'Hide' },
    message: {
      id: 'Halo All Fill Dev, saya melihat tema Nyala dan ingin dibuatkan website serupa.',
      en: 'Hi All Fill Dev, I saw the Nyala theme and would like a similar website.',
    },
  },
} satisfies Record<string, unknown>
