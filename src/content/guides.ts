import type { L } from '@/lib/i18n'

export type GuideBlock = { type: 'p'; text: L } | { type: 'h2'; text: L }

export interface Guide {
  slug: string
  category: L
  readMinutes: number
  title: L
  excerpt: L
  image: string
  alt: L
  /** Isi artikel: array paragraf dan subjudul. */
  body: GuideBlock[]
}

const p = (id: string, en: string): GuideBlock => ({ type: 'p', text: { id, en } })
const h2 = (id: string, en: string): GuideBlock => ({ type: 'h2', text: { id, en } })

export const guidesPage = {
  label: { id: 'Panduan', en: 'Guides' },
  title: { id: 'Panduan untuk pembeli.', en: 'Guides for buyers.' },
  lead: {
    id: 'Artikel singkat tentang membaca spesifikasi, memilih bahan, dan menyiapkan dokumen ekspor.',
    en: 'Short articles on reading specifications, choosing materials, and preparing export documents.',
  },
  metaDescription: {
    id: 'Panduan pembeli briket dan arang kelapa: cara membaca lembar spesifikasi, memilih arang granular, dan dokumen ekspor.',
    en: 'Buyer guides for coconut briquettes and charcoal: reading spec sheets, choosing granular charcoal, and export documents.',
  },
  readTime: { id: '{n} menit baca', en: '{n} min read' },
  more: { id: 'Artikel lain', en: 'More articles' },
  cta: {
    title: { id: 'Siap membandingkan spesifikasi?', en: 'Ready to compare specifications?' },
    lead: {
      id: 'Kirim kebutuhan Anda, kami balas dengan lembar spesifikasi dan penawaran tertulis.',
      en: 'Send us your requirements and we reply with a spec sheet and a written quotation.',
    },
  },
}

export const guides: Guide[] = [
  {
    slug: 'cara-membaca-lembar-spesifikasi-briket-shisha',
    category: { id: 'Panduan', en: 'Guide' },
    readMinutes: 4,
    title: { id: 'Cara membaca lembar spesifikasi briket shisha', en: 'How to read a shisha briquette spec sheet' },
    excerpt: {
      id: 'Kalor, abu, air, dan karbon terikat: apa artinya bagi pembeli dan angka mana yang perlu masuk kontrak.',
      en: 'Calorific value, ash, moisture, and fixed carbon: what they mean for buyers and which figures belong in the contract.',
    },
    image: '/images/panduan/baca-spek.webp',
    alt: { id: 'Briket kubus di samping lembar hasil uji lab', en: 'Cube briquettes next to a lab result sheet' },
    body: [
      p(
        'Lembar spesifikasi adalah satu-satunya cara membandingkan briket dari dua pabrik secara adil. Foto bisa terlihat sama, tetapi angka di lembar spek menentukan berapa lama briket menyala, seberapa banyak abu yang tersisa, dan apakah pelanggan Anda di lounge shisha akan puas. Berikut parameter yang biasa tercantum dan cara membacanya.',
        'A spec sheet is the only fair way to compare briquettes from two factories. Photos can look identical, but the figures on the sheet decide how long a briquette burns, how much ash it leaves, and whether your customers at a shisha lounge will be happy. Here are the usual parameters and how to read them.',
      ),
      h2('Nilai kalor', 'Calorific value'),
      p(
        'Nilai kalor, dalam kkal/kg, menunjukkan energi panas yang dilepas briket. Untuk shisha, angka di atas 7.000 kkal/kg umumnya dianggap grade ekspor. Kalor terlalu rendah membuat briket cepat habis dan harus sering diganti; perhatikan juga apakah angka diukur dalam kondisi kering (dry basis) atau apa adanya, karena hasilnya bisa berbeda cukup jauh.',
        'Calorific value, in kcal/kg, shows how much heat a briquette releases. For shisha, figures above 7,000 kcal/kg are generally treated as export grade. Low calorific value means briquettes burn out quickly and need frequent replacement. Also check whether the figure is measured on a dry basis or as received, as the results can differ noticeably.',
      ),
      h2('Kadar abu dan warna abu', 'Ash content and ash color'),
      p(
        'Kadar abu adalah sisa yang tidak terbakar. Makin rendah makin baik: grade ekspor biasanya di bawah 3%. Warna abu putih keabuan menandakan pembakaran sempurna dan bahan baku bersih, sementara abu gelap atau kemerahan sering berarti ada campuran bahan lain atau perekat berlebih.',
        'Ash content is what remains unburned. Lower is better: export grade is usually below 3%. Greyish-white ash indicates complete combustion and clean raw material, while dark or reddish ash often points to mixed materials or too much binder.',
      ),
      h2('Kadar air dan zat terbang', 'Moisture and volatile matter'),
      p(
        'Kadar air di atas 8% membuat briket sulit menyala, berasap, dan bisa retak saat dikirim. Zat terbang adalah komponen yang menguap saat dipanaskan; angka yang terlalu tinggi berarti lebih banyak asap dan bau. Kedua angka ini penting untuk shisha karena asap langsung terasa oleh pengguna.',
        'Moisture above 8% makes briquettes hard to light, smoky, and prone to cracking in transit. Volatile matter is what evaporates when heated; high figures mean more smoke and odor. Both matter for shisha because users notice smoke immediately.',
      ),
      h2('Karbon terikat dan benda asing', 'Fixed carbon and foreign matter'),
      p(
        'Karbon terikat adalah bagian yang benar-benar terbakar sebagai bara. Di atas 75% menandakan arang batok berkualitas. Benda asing, seperti pasir atau serpihan, sebaiknya di bawah 1% karena mengganggu pembakaran dan merusak kesan produk.',
        'Fixed carbon is the part that actually burns as embers. Above 75% indicates quality shell charcoal. Foreign matter such as sand or chips should stay below 1% because it disrupts burning and hurts product perception.',
      ),
      h2('Angka mana yang masuk kontrak', 'Which figures go into the contract'),
      p(
        'Minta minimal lima angka ditulis di kontrak: nilai kalor, kadar abu, kadar air, karbon terikat, dan ukuran. Sepakati juga metode uji dan toleransinya, lalu minta hasil uji lab per batch dilampirkan saat pengiriman. Dengan begitu, sampel yang Anda setujui benar-benar sama dengan barang yang tiba di gudang.',
        'Ask for at least five figures in the contract: calorific value, ash content, moisture, fixed carbon, and size. Agree on the test method and tolerances, and request lab results for each batch at shipment. That way, the sample you approved matches what arrives at your warehouse.',
      ),
    ],
  },
  {
    slug: 'arang-granular-karbon-terikat-abu-densitas',
    category: { id: 'Edukasi', en: 'Explainer' },
    readMinutes: 4,
    title: { id: 'Arang granular: karbon terikat, abu, dan densitas', en: 'Granular charcoal: fixed carbon, ash, and density' },
    excerpt: {
      id: 'Tiga angka yang menentukan apakah arang granular cocok untuk karbon aktif, filter, atau briket.',
      en: 'Three figures that decide whether granular charcoal suits activated carbon, filtration, or briquettes.',
    },
    image: '/images/panduan/arang-granular.webp',
    alt: { id: 'Arang batok granular di telapak tangan bersarung', en: 'Granular shell charcoal in a gloved palm' },
    body: [
      p(
        'Arang granular adalah arang batok kelapa yang dihancurkan lalu diayak ke rentang ukuran tertentu. Bentuknya yang seragam membuatnya mudah dimasukkan ke reaktor aktivasi, tabung filter, atau mesin cetak briket. Namun tidak semua arang granular sama. Tiga angka berikut paling menentukan apakah satu batch cocok untuk kebutuhan Anda.',
        'Granular charcoal is coconut shell charcoal that has been crushed and screened to a set size range. Its uniform shape makes it easy to feed into activation reactors, filter columns, or briquette presses. But not all granular charcoal is the same. These three figures decide most whether a batch fits your needs.',
      ),
      h2('Karbon terikat', 'Fixed carbon'),
      p(
        'Untuk bahan baku karbon aktif, karbon terikat menentukan berapa banyak produk akhir yang bisa dihasilkan. Arang dengan karbon terikat di atas 80% memberi rendemen aktivasi lebih tinggi dan pori yang lebih baik. Angka ini sangat dipengaruhi oleh suhu dan lama karbonisasi di tungku.',
        'For activated carbon feedstock, fixed carbon determines how much finished product you can make. Charcoal above 80% fixed carbon gives higher activation yield and better pore development. This figure depends heavily on kiln temperature and carbonization time.',
      ),
      h2('Kadar abu', 'Ash content'),
      p(
        'Abu adalah mineral yang tidak ikut terbakar maupun teraktivasi. Abu tinggi menurunkan daya serap karbon aktif dan bisa menyumbat filter. Batok kelapa secara alami rendah abu, sehingga angka di bawah 3% realistis selama bahan baku bersih dari serabut dan tanah.',
        'Ash is mineral content that neither burns nor activates. High ash lowers the adsorption capacity of activated carbon and can clog filters. Coconut shell is naturally low in ash, so figures below 3% are realistic as long as the raw material is free of fiber and soil.',
      ),
      h2('Densitas curah dan ukuran mesh', 'Bulk density and mesh size'),
      p(
        'Densitas curah, dalam g/cm³, menunjukkan berapa banyak arang yang muat dalam satu volume. Densitas yang konsisten penting untuk takaran mesin dan perhitungan muatan kontainer. Ukuran mesh, misalnya 4-8 mesh, menentukan aliran udara atau cairan saat arang dipakai sebagai media filter. Minta distribusi ukuran, bukan hanya rentang, karena batch dengan banyak debu halus akan berperilaku berbeda.',
        'Bulk density, in g/cm³, shows how much charcoal fits in a given volume. Consistent density matters for machine dosing and container load planning. Mesh size, for example 4-8 mesh, determines how air or liquid flows when the charcoal is used as filter media. Ask for the size distribution, not just the range, because batches with many fines behave differently.',
      ),
      h2('Menyesuaikan dengan kebutuhan', 'Matching it to your use'),
      p(
        'Untuk karbon aktif, prioritaskan karbon terikat dan abu. Untuk filter, prioritaskan ukuran mesh dan kekerasan butir. Untuk bahan baku briket, densitas dan kadar air lebih penting karena memengaruhi hasil cetak. Sampaikan penggunaan akhir saat meminta penawaran supaya pabrik bisa menyesuaikan proses ayak dan sortir.',
        'For activated carbon, prioritize fixed carbon and ash. For filtration, prioritize mesh size and grain hardness. For briquette feedstock, density and moisture matter more because they affect pressing results. Share the end use when requesting a quote so the factory can adjust screening and sorting.',
      ),
    ],
  },
  {
    slug: 'dokumen-ekspor-briket',
    category: { id: 'Ekspor', en: 'Export' },
    readMinutes: 4,
    title: { id: 'Dokumen yang disiapkan untuk ekspor briket', en: 'Documents prepared for briquette exports' },
    excerpt: {
      id: 'Dari kontrak dan hasil uji lab sampai dokumen pengapalan: apa yang disiapkan pabrik dan apa yang disiapkan pembeli.',
      en: 'From contract and lab results to shipping documents: what the factory prepares and what the buyer prepares.',
    },
    image: '/images/panduan/dokumen-ekspor.webp',
    alt: { id: 'Tumpukan master box di gudang siap muat kontainer', en: 'Stacked master boxes in a warehouse ready for container loading' },
    body: [
      p(
        'Ekspor briket melibatkan lebih banyak dokumen daripada pengiriman domestik. Sebagian disiapkan pabrik, sebagian oleh forwarder, dan sebagian bergantung pada aturan negara tujuan. Mengetahui pembagiannya sejak awal membantu menghindari kontainer tertahan di pelabuhan.',
        'Exporting briquettes involves more paperwork than domestic shipping. Some documents come from the factory, some from the forwarder, and some depend on destination rules. Knowing who handles what from the start helps avoid containers held at port.',
      ),
      h2('Dokumen dari pabrik', 'Documents from the factory'),
      p(
        'Pabrik menyiapkan kontrak atau proforma invoice dengan spesifikasi tertulis, commercial invoice, packing list yang merinci jumlah karton dan berat bersih, serta hasil uji lab (certificate of analysis) untuk batch yang dikirim. Hasil uji ini menjadi bukti bahwa barang sesuai dengan sampel yang disetujui.',
        'The factory prepares the contract or proforma invoice with written specifications, the commercial invoice, a packing list detailing carton count and net weight, and a certificate of analysis for the shipped batch. The lab report is the proof that goods match the approved sample.',
      ),
      h2('Dokumen pengapalan', 'Shipping documents'),
      p(
        'Bill of lading diterbitkan oleh pelayaran setelah barang dimuat. Certificate of origin diperlukan bila negara tujuan memberi tarif khusus berdasarkan asal barang. Untuk muatan arang, banyak jalur pelayaran meminta dokumen keselamatan dan hasil uji pemanasan sendiri (self-heating test) untuk memastikan muatan aman selama perjalanan. Persyaratan pastinya sebaiknya dikonfirmasi dengan forwarder sebelum booking.',
        'The bill of lading is issued by the shipping line after loading. A certificate of origin is needed when the destination grants preferential tariffs by origin. For charcoal cargo, many shipping lines ask for safety documents and a self-heating test report to confirm the cargo is safe in transit. Confirm the exact requirements with your forwarder before booking.',
      ),
      h2('Pembagian tugas lewat Incoterms', 'Splitting responsibilities with Incoterms'),
      p(
        'Incoterms menentukan sampai titik mana pabrik bertanggung jawab. Pada FOB, pabrik mengurus barang sampai dimuat di kapal pelabuhan asal, lalu pembeli menanggung pengapalan dan asuransi. Pada CIF, pabrik juga membayar ongkos kapal dan asuransi sampai pelabuhan tujuan. Pilihan ini memengaruhi siapa yang mengurus booking dan dokumen tertentu.',
        'Incoterms define where the factory\'s responsibility ends. Under FOB, the factory handles goods until they are loaded at the port of origin, and the buyer covers freight and insurance. Under CIF, the factory also pays freight and insurance to the destination port. The choice affects who handles booking and certain documents.',
      ),
      h2('Daftar periksa sebelum kontainer dimuat', 'Checklist before container loading'),
      p(
        'Pastikan spesifikasi di kontrak sama dengan hasil uji lab, jumlah karton di packing list sama dengan yang dimuat, label dan merek kemasan sudah disetujui, serta dokumen khusus negara tujuan sudah dikonfirmasi. Simpan foto proses muat sebagai arsip bersama kedua pihak.',
        'Make sure the contract specifications match the lab results, the carton count on the packing list matches what is loaded, packaging labels and branding are approved, and any destination-specific documents are confirmed. Keep photos of the loading process as a shared record.',
      ),
    ],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug)
}
