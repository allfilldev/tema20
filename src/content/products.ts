import type { L } from '@/lib/i18n'
import type { PackagingId } from './packaging'
import { eq, ge, le, range, row, txt, unit } from './specs'

export type Category = 'briket' | 'arang' | 'kopra' | 'olahan'

export type SpecValue =
  | { op?: '≥' | '≤'; num: number; unit?: L } // ≥ 7.000 kkal/kg
  | { range: [number, number]; unit?: L } // 22-28 mm
  | { text: L } // Putih keabuan

export interface SpecRow {
  key: string
  label: L
  value: SpecValue
}

export type GradeId = 'premium' | 'standar' | 'domestik'

export interface Grade {
  id: GradeId
  name: L
  specs: Pick<SpecRow, 'key' | 'value'>[] // abu, kalor, ukuran
  fit: L // Cocok untuk
}

export interface Product {
  slug: string
  sku: string
  category: Category
  /** Tampil di 6 kartu unggulan Beranda. */
  featured: boolean
  name: L
  material: L
  summary: L
  tags: L<string[]>
  /** 3 atribut di kartu katalog. */
  cardAttrs: SpecRow[]
  /** 4 angka di atas halaman detail. */
  stats: SpecRow[]
  grades?: Grade[]
  /** Ukuran kubus dalam mm. */
  sizes?: number[]
  moq: L
  specIntro: L
  /** Tabel 01 Spesifikasi dan isi PDF. */
  specs: SpecRow[]
  packaging: PackagingId[]
  faq: { q: L; a: L }[]
  images: { main: string; gallery: { src: string; alt: L }[] }
  /** Alt foto utama. */
  alt: L
  /** Slug produk serupa. Default: kategori sama. */
  related?: string[]
}

/** Nama grade dipakai bersama oleh produk dan formulir penawaran. */
export const gradeNames: Record<GradeId, L> = {
  premium: { id: 'Premium ekspor', en: 'Premium export' },
  standar: { id: 'Standar ekspor', en: 'Standard export' },
  domestik: { id: 'Domestik', en: 'Domestic' },
}

const moqDefault: L = {
  id: 'Menyesuaikan volume dan durasi kontrak',
  en: 'Depends on volume and contract duration',
}

const specNote: L = {
  id: 'Angka di tabel adalah acuan grade standar ekspor. Hasil uji lab per batch dilampirkan di kontrak.',
  en: 'Figures are references for the standard export grade. Lab results per batch are attached to the contract.',
}

const faqProduction = {
  q: { id: 'Berapa lama produksinya?', en: 'How long does production take?' },
  a: {
    id: 'Mengikuti jumlah pesanan. Estimasi waktu tertulis di penawaran.',
    en: 'It depends on order quantity. The estimated lead time is stated in the quotation.',
  },
}

const faqSample = {
  q: { id: 'Bisa minta sampel dulu?', en: 'Can I get a sample first?' },
  a: {
    id: 'Bisa. Sampel dikirim dan disetujui sebelum produksi massal.',
    en: 'Yes. Samples are shipped and approved before mass production.',
  },
}

const img = (file: string) => `/images/produk/${file}.webp`

export const products: Product[] = [
  {
    slug: 'briket-shisha-kubus',
    sku: 'NY-BR-01',
    category: 'briket',
    featured: true,
    name: { id: 'Briket Shisha Kubus', en: 'Shisha Cube Briquette' },
    material: { id: 'Briket · 100% batok kelapa', en: 'Briquette · 100% coconut shell' },
    summary: {
      id: 'Briket kubus untuk shisha dan hookah. Dirancang untuk panas yang stabil, abu rendah, dan ukuran yang seragam antar batch.',
      en: 'Cube briquettes for shisha and hookah. Built for steady heat, low ash, and consistent size from batch to batch.',
    },
    tags: { id: ['Shisha', 'Hookah', 'Private label'], en: ['Shisha', 'Hookah', 'Private label'] },
    cardAttrs: [row('calorific', ge(7000, unit.kcal)), row('ash', le(3, unit.pct)), row('size', range(22, 28, unit.mm))],
    stats: [
      row('calorific', ge(7000, unit.kcal)),
      row('ash', le(3, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('cubeSize', range(22, 28, unit.mm)),
    ],
    grades: [
      {
        id: 'premium',
        name: gradeNames.premium,
        specs: [
          { key: 'ash', value: le(2.5, unit.pct) },
          { key: 'calorific', value: ge(7200, unit.kcal) },
          { key: 'size', value: range(22, 28, unit.mm) },
        ],
        fit: { id: 'Lounge shisha, merek premium', en: 'Shisha lounges, premium brands' },
      },
      {
        id: 'standar',
        name: gradeNames.standar,
        specs: [
          { key: 'ash', value: le(3, unit.pct) },
          { key: 'calorific', value: ge(7000, unit.kcal) },
          { key: 'size', value: range(22, 28, unit.mm) },
        ],
        fit: { id: 'Distributor dan trader ekspor', en: 'Export distributors and traders' },
      },
      {
        id: 'domestik',
        name: gradeNames.domestik,
        specs: [
          { key: 'ash', value: le(5, unit.pct) },
          { key: 'calorific', value: ge(6000, unit.kcal) },
          { key: 'size', value: eq(25, unit.mm) },
        ],
        fit: { id: 'Pasar dalam negeri, reseller', en: 'Domestic market, resellers' },
      },
    ],
    sizes: [22, 24, 25, 26, 28],
    moq: moqDefault,
    specIntro: {
      id: 'Dibuat dari arang batok kelapa yang dipres menjadi kubus padat. Kadar air dikontrol sebelum pengepresan agar briket tidak retak dan tidak berasap saat dibakar.',
      en: 'Made from coconut shell charcoal pressed into dense cubes. Moisture is controlled before pressing so the briquettes do not crack or smoke when lit.',
    },
    specs: [
      row('calorific', ge(7000, unit.kcal)),
      row('ash', le(3, unit.pct)),
      row('ashColor', txt('Putih keabuan', 'Greyish white')),
      row('fixedCarbon', ge(75, unit.pct)),
      row('volatile', le(20, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('foreign', le(1, unit.pct)),
      row('size', range(22, 28, unit.mm)),
    ],
    packaging: ['box-1kg', 'master-box'],
    faq: [
      {
        q: { id: 'Berapa lama satu kubus menyala?', en: 'How long does one cube burn?' },
        a: {
          id: 'Bergantung pada ukuran kubus dan alat yang dipakai. Data durasi bakar dari uji internal kami sertakan di penawaran.',
          en: 'It depends on cube size and the equipment used. Burn time data from our internal tests is included in the quotation.',
        },
      },
      {
        q: { id: 'Apa komposisinya?', en: 'What is it made of?' },
        a: {
          id: 'Komposisi lengkap tertulis di lembar spesifikasi yang dikirim bersama penawaran.',
          en: 'The full composition is listed on the spec sheet sent with the quotation.',
        },
      },
      {
        q: { id: 'Bisa ukuran di luar 22-28 mm?', en: 'Can you make sizes outside 22-28 mm?' },
        a: {
          id: 'Bisa lewat R&D formulasi. Sampel dibuat dan disetujui dulu sebelum produksi.',
          en: 'Yes, through formulation R&D. A sample is made and approved before production.',
        },
      },
      faqProduction,
    ],
    images: {
      main: img('ny-br-01'),
      gallery: [
        { src: img('ny-br-01-tekstur'), alt: { id: 'Tekstur permukaan briket kubus dari dekat', en: 'Close-up of the cube briquette surface' } },
        { src: img('ny-br-01-menyala'), alt: { id: 'Briket kubus menyala di mangkuk shisha', en: 'Lit cube briquette in a shisha bowl' } },
        { src: img('ny-br-01-abu'), alt: { id: 'Abu putih sisa pembakaran briket', en: 'White ash left after burning' } },
      ],
    },
    alt: { id: 'Briket shisha kubus dari batok kelapa', en: 'Coconut shell shisha cube briquettes' },
    related: ['briket-heksagonal', 'briket-bantal', 'arang-batok-kelapa'],
  },
  {
    slug: 'briket-heksagonal',
    sku: 'NY-BR-02',
    category: 'briket',
    featured: true,
    name: { id: 'Briket Heksagonal', en: 'Hexagonal Briquette' },
    material: { id: 'Briket · arang batok kelapa', en: 'Briquette · coconut shell charcoal' },
    summary: {
      id: 'Briket heksagonal berlubang tengah untuk BBQ, restoran, dan pemanas industri. Lubang tengah membantu aliran udara sehingga cepat membara dan panasnya merata.',
      en: 'Hollow-core hexagonal briquettes for BBQ, restaurants, and industrial heating. The center hole improves airflow for a fast, even burn.',
    },
    tags: { id: ['BBQ', 'Restoran', 'Industri'], en: ['BBQ', 'Restaurant', 'Industrial'] },
    cardAttrs: [
      row('calorific', ge(6800, unit.kcal)),
      row('ash', le(4, unit.pct)),
      row('shape', txt('Heksagonal berlubang', 'Hollow hexagon')),
    ],
    stats: [
      row('calorific', ge(6800, unit.kcal)),
      row('ash', le(4, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('size', txt('Ø 45 × 50-200', 'Ø 45 × 50-200')),
    ],
    grades: [
      {
        id: 'standar',
        name: gradeNames.standar,
        specs: [
          { key: 'ash', value: le(4, unit.pct) },
          { key: 'calorific', value: ge(6800, unit.kcal) },
          { key: 'size', value: range(50, 200, unit.mm) },
        ],
        fit: { id: 'Distributor BBQ dan restoran', en: 'BBQ distributors and restaurants' },
      },
      {
        id: 'domestik',
        name: gradeNames.domestik,
        specs: [
          { key: 'ash', value: le(6, unit.pct) },
          { key: 'calorific', value: ge(6000, unit.kcal) },
          { key: 'size', value: range(50, 200, unit.mm) },
        ],
        fit: { id: 'Rumah makan dan pemanas industri', en: 'Eateries and industrial heating' },
      },
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Arang batok kelapa dihaluskan, dicampur perekat tapioka, lalu diekstrusi menjadi batang heksagonal berlubang dan dipotong sesuai panjang pesanan.',
      en: 'Coconut shell charcoal is milled, mixed with tapioca binder, extruded into hollow hexagonal rods, and cut to the ordered length.',
    },
    specs: [
      row('calorific', ge(6800, unit.kcal)),
      row('ash', le(4, unit.pct)),
      row('fixedCarbon', ge(72, unit.pct)),
      row('volatile', le(22, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('burnTime', ge(180, unit.min)),
      row('foreign', le(1, unit.pct)),
      row('size', range(50, 200, unit.mm)),
    ],
    packaging: ['corrugated-10kg', 'master-box'],
    faq: [
      {
        q: { id: 'Berapa panjang batang yang tersedia?', en: 'What lengths are available?' },
        a: {
          id: 'Panjang 50 sampai 200 mm, dipotong sesuai pesanan. Diameter standar 45 mm.',
          en: 'Lengths from 50 to 200 mm, cut to order. Standard diameter is 45 mm.',
        },
      },
      {
        q: { id: 'Apakah berasap saat dibakar?', en: 'Does it smoke when lit?' },
        a: {
          id: 'Asap minim setelah bara terbentuk. Kadar air dijaga di bawah 8% untuk menekan asap.',
          en: 'Smoke is minimal once embers form. Moisture is kept below 8% to reduce smoke.',
        },
      },
      faqSample,
      faqProduction,
    ],
    images: { main: img('ny-br-02'), gallery: [] },
    alt: { id: 'Briket heksagonal berlubang dari arang batok kelapa', en: 'Hollow hexagonal coconut charcoal briquettes' },
  },
  {
    slug: 'briket-bantal',
    sku: 'NY-BR-03',
    category: 'briket',
    featured: true,
    name: { id: 'Briket Bantal', en: 'Pillow Briquette' },
    material: { id: 'Briket · arang batok kelapa', en: 'Briquette · coconut shell charcoal' },
    summary: {
      id: 'Briket bentuk bantal untuk BBQ rumahan dan food service. Mudah dinyalakan, ukurannya pas untuk panggangan kecil sampai sedang.',
      en: 'Pillow-shaped briquettes for home BBQ and food service. Easy to light and sized for small to medium grills.',
    },
    tags: { id: ['BBQ', 'Food service', 'Retail'], en: ['BBQ', 'Food service', 'Retail'] },
    cardAttrs: [
      row('calorific', ge(6500, unit.kcal)),
      row('ash', le(5, unit.pct)),
      row('use', txt('BBQ, food service', 'BBQ, food service')),
    ],
    stats: [
      row('calorific', ge(6500, unit.kcal)),
      row('ash', le(5, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('size', txt('50 × 45 × 30', '50 × 45 × 30')),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Arang batok kelapa dicetak dengan roller press menjadi bentuk bantal, lalu dikeringkan dengan oven sampai kadar air sesuai acuan.',
      en: 'Coconut shell charcoal is roller-pressed into pillow shapes, then oven-dried to the reference moisture level.',
    },
    specs: [
      row('calorific', ge(6500, unit.kcal)),
      row('ash', le(5, unit.pct)),
      row('fixedCarbon', ge(70, unit.pct)),
      row('volatile', le(25, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('burnTime', ge(150, unit.min)),
      row('foreign', le(2, unit.pct)),
      row('size', txt('50 × 45 × 30 mm', '50 × 45 × 30 mm')),
    ],
    packaging: ['pouch-5kg', 'corrugated-10kg'],
    faq: [
      {
        q: { id: 'Bisa dikemas untuk ritel?', en: 'Can it be packed for retail?' },
        a: {
          id: 'Bisa. Paper pouch 5 kg dengan merek Anda adalah format yang paling sering dipesan.',
          en: 'Yes. A 5 kg paper pouch under your brand is the most requested format.',
        },
      },
      {
        q: { id: 'Butuh cairan pemantik?', en: 'Does it need lighter fluid?' },
        a: {
          id: 'Tidak wajib. Starter chimney atau fire starter padat sudah cukup.',
          en: 'Not required. A chimney starter or solid fire starter is enough.',
        },
      },
      faqSample,
      faqProduction,
    ],
    images: { main: img('ny-br-03'), gallery: [] },
    alt: { id: 'Briket bantal untuk BBQ', en: 'Pillow briquettes for BBQ' },
  },
  {
    slug: 'arang-batok-kelapa',
    sku: 'NY-AR-01',
    category: 'arang',
    featured: true,
    name: { id: 'Arang Batok Kelapa', en: 'Coconut Shell Charcoal' },
    material: { id: 'Arang · batok kelapa tua', en: 'Charcoal · mature coconut shell' },
    summary: {
      id: 'Arang batok kelapa bongkahan untuk bahan baku briket, karbon aktif, dan industri. Dibakar dengan tungku tertutup supaya karbon terikat tinggi.',
      en: 'Lump coconut shell charcoal for briquette feedstock, activated carbon, and industry. Fired in closed kilns for high fixed carbon.',
    },
    tags: { id: ['Bahan baku', 'Karbon aktif', 'Industri'], en: ['Feedstock', 'Activated carbon', 'Industrial'] },
    cardAttrs: [
      row('fixedCarbon', ge(75, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('shape', txt('Bongkahan', 'Lumps')),
    ],
    stats: [
      row('fixedCarbon', ge(75, unit.pct)),
      row('ash', le(3, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('size', range(10, 50, unit.mm)),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Batok kelapa tua dipilih, dibersihkan dari serabut, lalu dikarbonisasi di tungku tertutup. Arang diayak untuk memisahkan bongkahan dari remah.',
      en: 'Mature coconut shells are sorted, cleaned of fiber, and carbonized in closed kilns. The charcoal is screened to separate lumps from fines.',
    },
    specs: [
      row('fixedCarbon', ge(75, unit.pct)),
      row('ash', le(3, unit.pct)),
      row('volatile', le(15, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('calorific', ge(7000, unit.kcal)),
      row('foreign', le(1, unit.pct)),
      row('size', range(10, 50, unit.mm)),
      row('color', txt('Hitam mengilap', 'Glossy black')),
    ],
    packaging: ['master-box'],
    faq: [
      {
        q: { id: 'Bisa untuk bahan karbon aktif?', en: 'Is it suitable for activated carbon?' },
        a: {
          id: 'Bisa. Karbon terikat di atas 75% dan abu rendah cocok untuk aktivasi.',
          en: 'Yes. Fixed carbon above 75% and low ash suit activation.',
        },
      },
      {
        q: { id: 'Dikirim dalam kemasan apa?', en: 'How is it packed?' },
        a: {
          id: 'Karung atau jumbo bag untuk curah, atau master box sesuai permintaan.',
          en: 'Sacks or jumbo bags for bulk, or master boxes on request.',
        },
      },
      faqSample,
      faqProduction,
    ],
    images: { main: img('ny-ar-01'), gallery: [] },
    alt: { id: 'Bongkahan arang batok kelapa', en: 'Coconut shell charcoal lumps' },
    related: ['arang-batok-granular', 'arang-batok-bubuk', 'briket-shisha-kubus'],
  },
  {
    slug: 'kopra-edible',
    sku: 'NY-KP-01',
    category: 'kopra',
    featured: true,
    name: { id: 'Kopra Edible', en: 'Edible Copra' },
    material: { id: 'Kopra · daging kelapa kering', en: 'Copra · dried coconut meat' },
    summary: {
      id: 'Kopra putih food grade untuk pabrik minyak kelapa pangan. Dikeringkan dengan pengering bersih, bukan pengasapan, supaya warna dan aroma terjaga.',
      en: 'Food-grade white copra for edible coconut oil mills. Dried with clean dryers instead of smoke to keep color and aroma.',
    },
    tags: { id: ['Food grade', 'Minyak pangan'], en: ['Food grade', 'Edible oil'] },
    cardAttrs: [
      row('grade', txt('Food grade', 'Food grade')),
      row('moisture', le(6, unit.pct)),
      row('use', txt('Minyak kelapa pangan', 'Edible coconut oil')),
    ],
    stats: [
      row('moisture', le(6, unit.pct)),
      row('oil', ge(65, unit.pct)),
      row('ffa', le(1, unit.pct)),
      row('color', txt('Putih', 'White')),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Daging kelapa tua dibelah, dikeringkan dengan pengering udara panas sampai kadar air di bawah 6%, lalu disortir untuk membuang potongan berjamur atau gosong.',
      en: 'Mature coconut meat is split and hot-air dried to below 6% moisture, then sorted to remove moldy or scorched pieces.',
    },
    specs: [
      row('moisture', le(6, unit.pct)),
      row('oil', ge(65, unit.pct)),
      row('ffa', le(1, unit.pct)),
      row('aflatoxin', txt('≤ 10 ppb', '≤ 10 ppb')),
      row('color', txt('Putih', 'White')),
      row('foreign', le(0.5, unit.pct)),
    ],
    packaging: [],
    faq: [
      {
        q: { id: 'Apa beda kopra edible dan kopra mill?', en: 'What is the difference between edible and mill copra?' },
        a: {
          id: 'Kopra edible dikeringkan tanpa asap dan disortir ketat untuk minyak pangan. Kopra mill untuk minyak industri dengan toleransi warna lebih longgar.',
          en: 'Edible copra is dried smoke-free and strictly sorted for food oil. Mill copra is for industrial oil with looser color tolerance.',
        },
      },
      {
        q: { id: 'Dikirim dalam kemasan apa?', en: 'How is it packed?' },
        a: {
          id: 'Karung polipropilena 50 kg atau curah dalam kontainer, mengikuti kontrak.',
          en: 'Polypropylene 50 kg sacks or bulk in containers, per contract.',
        },
      },
      faqSample,
      faqProduction,
    ],
    images: { main: img('ny-kp-01'), gallery: [] },
    alt: { id: 'Kopra putih food grade', en: 'Food-grade white copra' },
  },
  {
    slug: 'cuka-kelapa',
    sku: 'NY-OL-01',
    category: 'olahan',
    featured: true,
    name: { id: 'Cuka Kelapa', en: 'Coconut Vinegar' },
    material: { id: 'Olahan · nira kelapa', en: 'Coconut product · coconut sap' },
    summary: {
      id: 'Cuka dari nira kelapa yang difermentasi alami. Untuk industri makanan, saus, dan label pribadi.',
      en: 'Naturally fermented vinegar from coconut sap. For food manufacturers, sauces, and private label.',
    },
    tags: { id: ['Fermentasi alami', 'Food service', 'Private label'], en: ['Natural fermentation', 'Food service', 'Private label'] },
    cardAttrs: [
      row('material', txt('Nira kelapa', 'Coconut sap')),
      row('process', txt('Fermentasi alami', 'Natural fermentation')),
      row('packaging', txt('Botol, jeriken', 'Bottles, jerry cans')),
    ],
    stats: [
      row('acidity', range(4, 5, unit.pct)),
      row('material', txt('Nira kelapa', 'Coconut sap')),
      row('process', txt('Fermentasi alami', 'Natural fermentation')),
      row('packaging', txt('Botol, jeriken', 'Bottles, jerry cans')),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Nira kelapa segar difermentasi menjadi alkohol, lalu menjadi asam asetat secara alami. Cuka disaring dan dipasteurisasi sebelum dikemas.',
      en: 'Fresh coconut sap ferments into alcohol and then naturally into acetic acid. The vinegar is filtered and pasteurized before packing.',
    },
    specs: [
      row('acidity', range(4, 5, unit.pct)),
      row('material', txt('100% nira kelapa', '100% coconut sap')),
      row('process', txt('Fermentasi alami', 'Natural fermentation')),
      row('color', txt('Bening kekuningan', 'Clear to pale yellow')),
      row('foreign', txt('Tanpa endapan', 'No sediment')),
    ],
    packaging: [],
    faq: [
      {
        q: { id: 'Ukuran kemasan apa saja?', en: 'What pack sizes are available?' },
        a: {
          id: 'Botol 500 ml dan 1 liter, atau jeriken 20 liter untuk industri.',
          en: '500 ml and 1 liter bottles, or 20 liter jerry cans for industry.',
        },
      },
      {
        q: { id: 'Berapa lama masa simpannya?', en: 'What is the shelf life?' },
        a: {
          id: 'Masa simpan tertulis di lembar spesifikasi dan label, mengikuti hasil uji per batch.',
          en: 'Shelf life is stated on the spec sheet and label, based on per-batch testing.',
        },
      },
      faqSample,
      faqProduction,
    ],
    images: { main: img('ny-ol-01'), gallery: [] },
    alt: { id: 'Botol cuka kelapa', en: 'Bottle of coconut vinegar' },
    related: ['gula-kelapa', 'minyak-kelapa-murni', 'kopra-edible'],
  },
  // Lima produk di bawah memakai angka spek acuan. Foto sementara memakai foto
  // produk sekategori sampai packshot final masuk (Phase 5).
  {
    slug: 'arang-batok-granular',
    sku: 'NY-AR-02',
    category: 'arang',
    featured: false,
    name: { id: 'Arang Batok Granular', en: 'Granular Shell Charcoal' },
    material: { id: 'Arang · batok kelapa, diayak', en: 'Charcoal · screened coconut shell' },
    summary: {
      id: 'Arang batok kelapa yang dihancurkan dan diayak ke ukuran mesh tertentu. Untuk bahan baku karbon aktif, filter, dan briket.',
      en: 'Coconut shell charcoal crushed and screened to a set mesh range. For activated carbon feedstock, filters, and briquettes.',
    },
    tags: { id: ['Karbon aktif', 'Filter', 'Bahan baku'], en: ['Activated carbon', 'Filtration', 'Feedstock'] },
    cardAttrs: [
      row('fixedCarbon', ge(80, unit.pct)),
      row('ash', le(3, unit.pct)),
      row('particle', range(4, 8, unit.mesh)),
    ],
    stats: [
      row('fixedCarbon', ge(80, unit.pct)),
      row('ash', le(3, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('particle', range(4, 8, unit.mesh)),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Arang batok kelapa dihancurkan dengan crusher, lalu diayak bertingkat sampai rentang mesh sesuai pesanan. Debu halus dipisahkan agar densitas seragam.',
      en: 'Shell charcoal is crushed and multi-stage screened to the ordered mesh range. Fines are removed for uniform density.',
    },
    specs: [
      row('fixedCarbon', ge(80, unit.pct)),
      row('ash', le(3, unit.pct)),
      row('volatile', le(12, unit.pct)),
      row('moisture', le(8, unit.pct)),
      row('density', range(0.45, 0.55, unit.gcm3)),
      row('particle', range(4, 8, unit.mesh)),
    ],
    packaging: ['master-box'],
    faq: [
      {
        q: { id: 'Bisa ukuran mesh lain?', en: 'Can you supply other mesh sizes?' },
        a: {
          id: 'Bisa. Rentang 2-4, 4-8, sampai 8-30 mesh tersedia sesuai pesanan.',
          en: 'Yes. Ranges from 2-4 and 4-8 up to 8-30 mesh are available to order.',
        },
      },
      faqSample,
      faqProduction,
    ],
    images: { main: img('ny-ar-01'), gallery: [] },
    alt: { id: 'Arang batok kelapa granular', en: 'Granular coconut shell charcoal' },
  },
  {
    slug: 'arang-batok-bubuk',
    sku: 'NY-AR-03',
    category: 'arang',
    featured: false,
    name: { id: 'Arang Batok Bubuk', en: 'Shell Charcoal Powder' },
    material: { id: 'Arang · batok kelapa, digiling', en: 'Charcoal · milled coconut shell' },
    summary: {
      id: 'Bubuk arang batok kelapa untuk bahan baku briket, campuran pakan, dan pupuk. Digiling dan diayak sampai ukuran halus seragam.',
      en: 'Coconut shell charcoal powder for briquette feedstock, feed additives, and fertilizer. Milled and screened to a uniform fine size.',
    },
    tags: { id: ['Bahan baku briket', 'Pertanian'], en: ['Briquette feedstock', 'Agriculture'] },
    cardAttrs: [
      row('fixedCarbon', ge(75, unit.pct)),
      row('ash', le(4, unit.pct)),
      row('particle', range(60, 100, unit.mesh)),
    ],
    stats: [
      row('fixedCarbon', ge(75, unit.pct)),
      row('ash', le(4, unit.pct)),
      row('moisture', le(10, unit.pct)),
      row('particle', range(60, 100, unit.mesh)),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Arang batok digiling dengan hammer mill lalu diayak. Bubuk dikemas rapat untuk menjaga kadar air.',
      en: 'Shell charcoal is hammer-milled and screened. The powder is sealed to hold moisture levels.',
    },
    specs: [
      row('fixedCarbon', ge(75, unit.pct)),
      row('ash', le(4, unit.pct)),
      row('volatile', le(15, unit.pct)),
      row('moisture', le(10, unit.pct)),
      row('particle', range(60, 100, unit.mesh)),
      row('foreign', le(1, unit.pct)),
    ],
    packaging: [],
    faq: [faqSample, faqProduction],
    images: { main: img('ny-ar-01'), gallery: [] },
    alt: { id: 'Bubuk arang batok kelapa', en: 'Coconut shell charcoal powder' },
  },
  {
    slug: 'kopra-mill',
    sku: 'NY-KP-02',
    category: 'kopra',
    featured: false,
    name: { id: 'Kopra Mill', en: 'Mill Copra' },
    material: { id: 'Kopra · untuk minyak industri', en: 'Copra · for industrial oil' },
    summary: {
      id: 'Kopra untuk pabrik minyak kelapa industri dan oleokimia. Kadar minyak tinggi dengan toleransi warna lebih longgar dari kopra edible.',
      en: 'Copra for industrial coconut oil and oleochemical mills. High oil content with looser color tolerance than edible copra.',
    },
    tags: { id: ['Minyak industri', 'Oleokimia'], en: ['Industrial oil', 'Oleochemical'] },
    cardAttrs: [
      row('grade', txt('Industri', 'Industrial')),
      row('moisture', le(7, unit.pct)),
      row('oil', ge(63, unit.pct)),
    ],
    stats: [
      row('moisture', le(7, unit.pct)),
      row('oil', ge(63, unit.pct)),
      row('ffa', le(3, unit.pct)),
      row('color', txt('Putih kecokelatan', 'Off-white to brown')),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Daging kelapa dikeringkan dengan pengering tungku sampai kadar air di bawah 7%. Disortir untuk membuang potongan busuk sebelum dikemas.',
      en: 'Coconut meat is kiln-dried to below 7% moisture and sorted to remove spoiled pieces before packing.',
    },
    specs: [
      row('moisture', le(7, unit.pct)),
      row('oil', ge(63, unit.pct)),
      row('ffa', le(3, unit.pct)),
      row('color', txt('Putih kecokelatan', 'Off-white to brown')),
      row('foreign', le(1, unit.pct)),
    ],
    packaging: [],
    faq: [faqSample, faqProduction],
    images: { main: img('ny-kp-01'), gallery: [] },
    alt: { id: 'Kopra untuk pabrik minyak', en: 'Copra for oil mills' },
  },
  {
    slug: 'gula-kelapa',
    sku: 'NY-OL-02',
    category: 'olahan',
    featured: false,
    name: { id: 'Gula Kelapa', en: 'Coconut Sugar' },
    material: { id: 'Olahan · nira kelapa', en: 'Coconut product · coconut sap' },
    summary: {
      id: 'Gula kelapa kristal (gula semut) dari nira segar. Untuk industri makanan, minuman, dan label pribadi.',
      en: 'Granulated coconut sugar from fresh sap. For food and beverage manufacturers and private label.',
    },
    tags: { id: ['Gula semut', 'Food service', 'Private label'], en: ['Granulated', 'Food service', 'Private label'] },
    cardAttrs: [
      row('material', txt('Nira kelapa', 'Coconut sap')),
      row('moisture', le(3, unit.pct)),
      row('particle', txt('Kristal 14 mesh', '14 mesh granules')),
    ],
    stats: [
      row('moisture', le(3, unit.pct)),
      row('sucrose', range(70, 80, unit.pct)),
      row('particle', txt('14 mesh', '14 mesh')),
      row('color', txt('Cokelat keemasan', 'Golden brown')),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Nira kelapa dimasak sampai mengental, dikristalkan, lalu diayak dan dikeringkan sampai kadar air di bawah 3%.',
      en: 'Coconut sap is cooked down, crystallized, then screened and dried to below 3% moisture.',
    },
    specs: [
      row('moisture', le(3, unit.pct)),
      row('sucrose', range(70, 80, unit.pct)),
      row('ash', le(2, unit.pct)),
      row('particle', txt('14 mesh', '14 mesh')),
      row('color', txt('Cokelat keemasan', 'Golden brown')),
      row('foreign', txt('Tanpa benda asing', 'No foreign matter')),
    ],
    packaging: ['pouch-5kg', 'corrugated-10kg'],
    faq: [faqSample, faqProduction],
    images: { main: img('ny-ol-01'), gallery: [] },
    alt: { id: 'Gula kelapa kristal', en: 'Granulated coconut sugar' },
  },
  {
    slug: 'minyak-kelapa-murni',
    sku: 'NY-OL-03',
    category: 'olahan',
    featured: false,
    name: { id: 'Minyak Kelapa Murni', en: 'Virgin Coconut Oil' },
    material: { id: 'Olahan · daging kelapa segar', en: 'Coconut product · fresh coconut meat' },
    summary: {
      id: 'Minyak kelapa murni (VCO) dari santan segar, diproses tanpa pemanasan tinggi. Untuk pangan, kosmetik, dan label pribadi.',
      en: 'Virgin coconut oil (VCO) from fresh coconut milk, processed without high heat. For food, cosmetics, and private label.',
    },
    tags: { id: ['VCO', 'Kosmetik', 'Private label'], en: ['VCO', 'Cosmetics', 'Private label'] },
    cardAttrs: [
      row('ffa', le(0.2, unit.pct)),
      row('moisture', le(0.1, unit.pct)),
      row('process', txt('Proses dingin', 'Cold process')),
    ],
    stats: [
      row('ffa', le(0.2, unit.pct)),
      row('moisture', le(0.1, unit.pct)),
      row('process', txt('Proses dingin', 'Cold process')),
      row('color', txt('Bening', 'Water clear')),
    ],
    moq: moqDefault,
    specIntro: {
      id: 'Santan dari daging kelapa segar dipisahkan minyaknya lewat fermentasi dan sentrifugasi tanpa pemanasan tinggi, lalu disaring sampai bening.',
      en: 'Oil is separated from fresh coconut milk by fermentation and centrifuge without high heat, then filtered until clear.',
    },
    specs: [
      row('ffa', le(0.2, unit.pct)),
      row('moisture', le(0.1, unit.pct)),
      row('process', txt('Fermentasi dan sentrifugasi', 'Fermentation and centrifuge')),
      row('color', txt('Bening', 'Water clear')),
      row('foreign', txt('Tanpa endapan', 'No sediment')),
    ],
    packaging: [],
    faq: [faqSample, faqProduction],
    images: { main: img('ny-ol-01'), gallery: [] },
    alt: { id: 'Botol minyak kelapa murni', en: 'Bottle of virgin coconut oil' },
  },
]

export const specFootnote = specNote

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductBySku(sku: string): Product | undefined {
  return products.find((p) => p.sku.toLowerCase() === sku.toLowerCase())
}

export function getFeatured(): Product[] {
  return products.filter((p) => p.featured)
}

export function getByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category)
}

/** 3 produk serupa: daftar eksplisit dulu, lalu kategori sama, lalu sisanya. */
export function getRelated(product: Product, count = 3): Product[] {
  const explicit = (product.related ?? [])
    .map((slug) => getProduct(slug))
    .filter((p): p is Product => Boolean(p))
  const sameCategory = products.filter((p) => p.category === product.category && p.slug !== product.slug)
  const others = products.filter((p) => p.category !== product.category)
  const seen = new Set<string>([product.slug])
  const result: Product[] = []
  for (const p of [...explicit, ...sameCategory, ...others]) {
    if (seen.has(p.slug)) continue
    seen.add(p.slug)
    result.push(p)
    if (result.length === count) break
  }
  return result
}
