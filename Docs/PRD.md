# PRD: Tema Nyala

Dec 1, 2026 · @Alan Ari

## Ringkasan

Nyala dibangun sebagai satu project Next.js 15.5 terpisah: website company profile B2B untuk pabrik arang dan olahan kelapa fiktif, sebagai tema showcase All Fill Dev di temaN.allfilldev.com. Mockup di canvas [Tema Nyala: Varian Hero](https://claude.ai/artifact/TRjaBFJwPm6bUYGZJY1NdB) sudah lengkap dengan foto. PRD ini menerjemahkan mockup itu jadi spesifikasi build.

- **Kategori:** Company Profile, manufaktur dan ekspor (B2B).
- **Lini produk:** briket, arang batok, kopra, olahan kelapa. Kode SKU format NY-XX-00.
- **Konversi utama:** formulir "Minta penawaran" yang dikirim ke WhatsApp. Tidak ada harga, keranjang, atau checkout.
- **Mockup yang ada:** Beranda (9 section, tinggi 8.700 px), Detail Produk (4.750 px), Header dengan 3 tone (light, dark, clear), Footer, dan 4 varian hero.
- **Hero:** Beranda di mockup memakai Hero A "Bara penuh". Pilihan final masih terbuka (lihat Keputusan terbuka).
- **Belum ada di mockup:** halaman katalog lengkap, halaman panduan dan artikel, 404, serta tampilan mobile.

## Tujuan dan kriteria sukses

Tema ini selesai kalau prospek jasa web bisa melihat compro B2B yang terasa seperti pabrik sungguhan, dan alur katalog, spesifikasi, lalu formulir penawaran ke WhatsApp berjalan tanpa hambatan di desktop dan mobile.

**Tujuan**

1. Menambah portofolio All Fill Dev untuk niche manufaktur dan ekspor.
2. Menunjukkan alur konversi B2B: katalog, lembar spek, formulir penawaran, WhatsApp.
3. Mudah di-rebrand: semua teks, produk, dan kontak ada di `src/content`, tidak ada konten yang di-hardcode di komponen.

**Kriteria sukses (dicek sebelum serah)**

- [ ] `pnpm build` lolos tanpa error TypeScript dan ESLint.
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO 100.
- [ ] LCP < 2,5 detik dan CLS < 0,1 di profil mobile Lighthouse.
- [ ] Tidak ada `href="#"` mati. Setiap tombol menuju halaman, anchor, PDF, atau WhatsApp.
- [ ] Formulir penawaran membuka wa.me dengan pesan terisi lengkap, termasuk produk, grade, dan ukuran yang dipilih di halaman detail.
- [ ] Tampilan sesuai mockup di lebar 1440 px dan rapi di 1024, 768, dan 390 px.
- [ ] Screenshot desktop dan mobile semua halaman sudah dicek.

## Ruang lingkup

Build ini statis: semua konten dari file TypeScript, tanpa database, CMS, atau penyimpanan lead. Satu-satunya jalur keluar data pengunjung adalah link wa.me.

| Masuk | Tidak masuk |
| --- | --- |
| Beranda 9 section sesuai mockup | CMS atau panel admin |
| Halaman katalog 11 produk dengan filter kategori | Database, API, penyimpanan data formulir |
| Halaman detail per produk (route dinamis, prerender) | Harga, keranjang, checkout |
| Formulir penawaran ke WhatsApp, terisi otomatis dari halaman detail | Akun dan login pembeli |
| PDF lembar spesifikasi per produk | Link marketplace eceran (tidak ada toko nyata) |
| Halaman panduan: daftar dan 3 artikel | Analytics dan GTM (bisa ditambah setelah live) |
| Bahasa ID dan EN (tombol ID / EN di header) | Bahasa selain ID dan EN |
| SEO teknis: metadata, sitemap, robots, OG image, JSON-LD | Blog dengan CMS atau pagination |
| ShowcaseCTA dan deploy aaPanel pm2 | Perubahan app lain di VPS |

Baris katalog 11 produk, panduan, dan EN bergantung pada keputusan di bagian Keputusan terbuka. Kalau salah satu dicoret, sisa arsitektur tetap sama.

## Sitemap dan kebutuhan per halaman

Ada 6 route halaman plus 1 route PDF. Bahasa Indonesia di root tanpa prefix, Inggris di bawah `/en`. Halaman yang belum ada di mockup dibangun dari komponen yang sama (header, kartu produk, tabel spek, footer).

| Route | Halaman | Sumber desain | Render |
| --- | --- | --- | --- |
| `/` | Beranda | Beranda.dc.html | SSG |
| `/produk` | Katalog 11 produk, filter kategori | Section Katalog + tombol "Lihat 11 produk lengkap" | SSG |
| `/produk/[slug]` | Detail produk | Detail.dc.html | SSG, `generateStaticParams` |
| `/panduan` | Daftar artikel | Section 06 Panduan | SSG |
| `/panduan/[slug]` | Artikel | Belum ada, pakai tipografi Detail | SSG |
| `/spesifikasi/[sku]` | PDF lembar spek (unduhan) | Tombol "Unduh PDF spesifikasi" | Route handler, `force-static` |
| `/en/...` | Versi EN dari 5 route halaman di atas | Sama | SSG |
| 404 | Halaman tidak ditemukan | Belum ada | Statis |

### Beranda

Header memakai tone `dark` transparan di atas hero, lalu berubah ke `light` solid setelah hero lewat.

1. **Hero (A, Bara penuh).** Foto full-bleed setinggi viewport, H1, subjudul, CTA "Minta penawaran" (ke `#penawaran`) dan "Lihat katalog" (ke `#katalog`), 4 angka spek: kalor, abu, air, ukuran.
2. **01 Katalog.** Tab Semua, Briket, Arang, Kopra, Olahan kelapa memfilter 6 kartu unggulan tanpa reload. Kartu berisi SKU, nama, 3 atribut, link detail. Tombol bawah ke `/produk`.
3. **02 Layanan.** Kartu OEM, Ekspor, R&D, masing-masing 3 poin dan CTA. CTA membuka formulir dengan topik terisi lewat `?topik=oem#penawaran`.
4. **03 Alur order.** 6 langkah berurutan dengan durasi admin 3-5 hari kerja dan sampling 3 hari kerja, catatan setelah DP, CTA "Mulai diskusi".
5. **04 Mutu.** 4 poin cek mutu dan tabel lembar spek acuan briket shisha (grade ekspor vs domestik, 6 parameter), tombol unduh PDF.
6. **05 Kemasan.** 4 kartu kemasan (box 1 kg, paper pouch 5 kg, corrugated 10 kg, master box) dan blok kemasan custom.
7. **06 Panduan.** 3 kartu artikel dan link "Semua artikel" ke `/panduan`.
8. **07 FAQ.** 6 pertanyaan, satu terbuka secara default, tombol "Tanya via WhatsApp".
9. **08 Kantor.** Alamat, jam, WhatsApp, email, tombol Google Maps, embed peta dengan `loading="lazy"`.
10. **09 Penawaran.** Formulir: nama atau perusahaan, produk (dari katalog), grade, jumlah, kemasan, catatan. Kirim membuka wa.me.

### Detail produk

1. Breadcrumb Beranda / Katalog / kategori / nama produk.
2. Galeri: foto utama dan 3 thumbnail (tekstur, menyala, abu). Klik thumbnail mengganti foto utama.
3. Info: SKU, kategori dan bahan, deskripsi, tag, 4 angka spek.
4. Pilihan grade (3) dan ukuran (5) sebagai pill. Pilihan disimpan di query string dan terbawa ke formulir penawaran.
5. Box MOQ, CTA "Minta penawaran" (formulir dengan produk, grade, ukuran terisi), "Tanya via WhatsApp" (pesan menyebut nama produk).
6. Link marketplace hanya tampil jika `site.marketplaceUrl` diisi. Default kosong, jadi tidak tampil.
7. 01 Spesifikasi: paragraf proses dan tabel 8 parameter, tombol PDF.
8. 02 Grade: tabel 3 grade dengan kolom abu, kalor, ukuran, cocok untuk.
9. 03 Kemasan: kemasan yang berlaku untuk produk ini dan blok custom.
10. 04 Tanya jawab: 4 pertanyaan khusus produk.
11. Produk serupa: 3 produk, kategori sama lebih dulu.
12. CTA penawaran penutup.

Bagian grade, ukuran, dan tabel grade bersifat opsional per produk. Kopra dan cuka tidak punya ukuran kubus, jadi blok itu tidak dirender bila datanya kosong.

### Halaman lain

- **Katalog `/produk`:** heading, tab kategori yang tersinkron dengan `?kategori=`, grid 11 kartu produk, CTA penawaran.
- **Panduan `/panduan`:** grid kartu artikel. **Artikel:** judul, kategori, waktu baca, foto, isi, CTA penawaran, 2 artikel lain.
- **404:** pesan singkat, link ke Beranda dan Katalog.
- **Mobile (semua halaman):** mockup hanya desktop. Nav jadi tombol menu dan drawer, grid turun ke 1 atau 2 kolom, tabel spek bisa digeser horizontal.

## Arsitektur Next.js

Arsitekturnya static-first: semua halaman di-prerender saat `next build`, lalu dilayani `next start` di belakang Nginx. Server tidak menyimpan data apa pun.

&#91;embedded content: arsitektur Nyala · build dan runtime\]

Konten mengalir satu arah dari `src/content` ke HTML. Saat runtime, Next hanya melayani file hasil build dan middleware locale, sedangkan isi formulir pindah langsung dari browser ke WhatsApp.

### Stack

| Lapisan | Pilihan | Catatan |
| --- | --- | --- |
| Framework | Next.js 15.5, App Router | Pola `E-Commerce/karsa-kriya` |
| UI | React 19 | Server Components sebagai default |
| Bahasa | TypeScript \~5.9 | TypeScript 7 belum kompatibel |
| Styling | Tailwind CSS 4 | Token di blok `@theme` globals.css |
| Font | Space Grotesk, Inter, JetBrains Mono | Self-host di `src/fonts` lewat `next/font/local` |
| PDF | @react-pdf/renderer | Hanya jalan saat build |
| Gambar | next/image + sharp | Sumber webp di `public/images` |
| Package manager | pnpm 10 | `--frozen-lockfile` di VPS |
| Runtime | Node.js versi VPS (minimal 18.18), pm2 | `next start -p 30NN -H 127.0.0.1` |

### Struktur folder

```text
nyala/
├─ public/
│  ├─ brand/allfilldev-logo.png
│  └─ images/            hero/ produk/ layanan/ kemasan/ panduan/
├─ src/
│  ├─ app/
│  │  ├─ [locale]/
│  │  │  ├─ layout.tsx              # root layout: <html lang>, Header, Footer, ShowcaseCTA
│  │  │  ├─ page.tsx                # Beranda
│  │  │  ├─ produk/page.tsx         # Katalog
│  │  │  ├─ produk/[slug]/page.tsx  # Detail
│  │  │  ├─ panduan/page.tsx
│  │  │  ├─ panduan/[slug]/page.tsx
│  │  │  ├─ [...rest]/page.tsx      # notFound()
│  │  │  ├─ not-found.tsx
│  │  │  └─ opengraph-image.tsx
│  │  ├─ spesifikasi/[sku]/route.ts # PDF, force-static
│  │  ├─ globals.css
│  │  ├─ sitemap.ts
│  │  └─ robots.ts
│  ├─ components/   # Header, Footer, Logo, ShowcaseCTA, ProductCard, SpecTable, ...
│  ├─ sections/
│  │  ├─ home/      # Hero, Catalog, Services, OrderFlow, Quality, Packaging, Guides, Faq, Office, Quote
│  │  └─ product/   # Gallery, Summary, Specs, Grades, Packaging, ProductFaq, Related
│  ├─ content/      # site, products, catalog, services, orderFlow, quality, packaging, faq, guides, ui
│  ├─ lib/          # i18n, whatsapp, seo, format
│  ├─ fonts/
│  └─ middleware.ts
├─ next.config.ts
└─ README.md
```

### Keputusan teknis

- **Rendering.** Semua route SSG lewat `generateStaticParams` (locale × slug) dengan `dynamicParams = false`, jadi slug asing langsung 404. Tidak ada `revalidate`: konten berubah berarti rebuild.
- **i18n tanpa library.** Segment `app/[locale]`, kamus bertipe di `src/content`, dan `middleware.ts` kecil. Path tanpa prefix di-rewrite ke `/id/...`, `/id/...` di-redirect 308 ke versi tanpa prefix, `/en/...` lewat apa adanya. Alasannya, konten statis dan kecil, fitur next-intl (ICU, plural) tidak terpakai. Tradeoff: hreflang (`alternates.languages`) dan link tombol ID / EN ditulis sendiri di `lib/i18n.ts`.
- **Catch-all 404.** `app/[locale]/[...rest]/page.tsx` memanggil `notFound()` supaya path asing tetap memakai layout dan halaman 404 bermerek.
- **Client island minimal.** Hanya 6 komponen `'use client'`: Header (tone saat scroll, drawer mobile), CategoryTabs, ProductGallery, VariantPicker, QuoteForm, ShowcaseCTA. FAQ memakai `<details name="faq">` bawaan browser, tanpa JS.
- **Formulir ke WhatsApp.** `lib/whatsapp.ts` berisi `buildQuoteMessage(data, locale)` dan `waLink(text)`. Prefill dibaca dari query string (`produk`, `grade`, `ukuran`, `topik`) lewat `useSearchParams` di dalam `<Suspense>`, supaya halaman tetap statis. Wajib diisi: nama, produk, jumlah. Submit memanggil `window.open(url, '_blank', 'noopener')`.
- **PDF spek.** `app/spesifikasi/[sku]/route.ts` merender PDF dengan @react-pdf/renderer dari `products.ts` yang sama, dengan `dynamic = 'force-static'`, jadi file dibuat sekali saat build. Satu PDF berlabel dwibahasa ID/EN. Butuh `serverExternalPackages: ['@react-pdf/renderer']` di `next.config.ts`. Cadangan bila library bermasalah: script `pnpm spec:pdf` yang menulis file ke `public/spesifikasi/`.
- **Gambar.** Webp yang sudah di-crop di `public/images`, dirender `next/image` dengan `sizes` sesuai slot. Hanya foto hero yang `priority`.
- **Font.** `next/font/local` dari `src/fonts` (woff2), variabel CSS dipetakan ke `@theme`. Tidak ada request ke Google Fonts saat runtime.

Matcher middleware harus melewatkan aset dan route non-halaman:

```ts
export const config = {
  matcher: ['/((?!_next|images|brand|spesifikasi|favicon.ico|sitemap.xml|robots.txt).*)'],
}
```

## Model konten dan tipe data

Satu sumber data per jenis konten, semua bertipe, dan setiap teks yang tampil ke pengunjung memakai tipe `L` (ID dan EN). Angka spek disimpan sebagai angka, lalu diformat per locale lewat `Intl.NumberFormat`, jadi 7.000 dan 2,5 di ID menjadi 7,000 dan 2.5 di EN.

```ts
// src/lib/i18n.ts
export const locales = ['id', 'en'] as const
export type Locale = (typeof locales)[number]
export type L<T = string> = Record<Locale, T>

// src/content/products.ts
export type Category = 'briket' | 'arang' | 'kopra' | 'olahan'

export type SpecValue =
  | { op?: '≥' | '≤'; num: number; unit?: L }      // ≥ 7.000 kkal/kg
  | { range: [number, number]; unit?: L }            // 22-28 mm
  | { text: L }                                      // Putih keabuan

export interface SpecRow { key: string; label: L; value: SpecValue }

export interface Grade {
  id: 'premium' | 'standar' | 'domestik'
  name: L
  specs: Pick<SpecRow, 'key' | 'value'>[]   // abu, kalor, ukuran
  fit: L                                    // Cocok untuk
}

export interface Product {
  slug: string                  // 'briket-shisha-kubus'
  sku: string                   // 'NY-BR-01'
  category: Category
  featured: boolean             // tampil di 6 kartu Beranda
  name: L
  material: L                   // 'Briket · 100% batok kelapa'
  summary: L
  tags: L<string[]>
  cardAttrs: SpecRow[]          // 3 atribut di kartu katalog
  stats: SpecRow[]              // 4 angka di atas halaman detail
  grades?: Grade[]
  sizes?: number[]              // [22, 24, 25, 26, 28]
  moq: L
  specIntro: L
  specs: SpecRow[]              // tabel 01 Spesifikasi dan isi PDF
  packaging: PackagingId[]
  faq: { q: L; a: L }[]
  images: { main: string; gallery: { src: string; alt: L }[] }
  related?: string[]            // slug; default: kategori sama
}
```

| File | Isi |
| --- | --- |
| `site.ts` | `url`, nama brand, blok kontak All Fill Dev, `marketplaceUrl?` (default kosong) |
| `products.ts` | 11 produk, fungsi `getProduct(slug)`, `getFeatured()`, `getByCategory()` |
| `catalog.ts` | Daftar kategori dan label tab |
| `services.ts` | 3 layanan (OEM, Ekspor, R&D) dengan poin dan id topik formulir |
| `orderFlow.ts` | 6 langkah alur order dan durasinya |
| `packaging.ts` | 4 jenis kemasan dan blok custom |
| `quality.ts` | 4 poin mutu dan tabel spek acuan (ekspor vs domestik) |
| `faq.ts` | 6 FAQ komersial Beranda |
| `guides.ts` | 3 artikel: slug, kategori, waktu baca, foto, isi sebagai array paragraf dan subjudul |
| `ui.ts` | String UI per locale: menu, label tombol, label formulir, teks pesan WhatsApp |

Blok kontak di `site.ts` mengikuti allfilldev.com: WhatsApp `62895326422692` (tampil `+62 895-3264-22692`), `info@allfilldev.com`, alamat Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang, Maps `https://maps.app.goo.gl/rhZBkKp7CNydwZQh7`, jam Senin sampai Sabtu 07.00 sampai 22.00 WIB, Instagram `@allfilldev`.

Format pesan WhatsApp (ID):

```text
Halo Nyala, saya ingin minta penawaran.

Nama/Perusahaan: {nama}
Topik: {topik}
Produk: {nama produk} ({sku})
Grade: {grade}
Ukuran: {ukuran} mm
Jumlah: {jumlah}
Kemasan: {kemasan}
Catatan: {catatan}
```

Baris yang kosong tidak ikut dikirim. Versi EN memakai label dari `ui.ts`.

## Design token dan komponen

Token diambil langsung dari mockup: dasar putih dan abu dingin, tinta hampir hitam, satu aksen oranye bara. Semua masuk ke blok `@theme` di `globals.css`, tidak ada hex di komponen.

| Token | Nilai | Dipakai untuk |
| --- | --- | --- |
| `--color-ink` | #0F1114 | Teks utama, tab dan pill aktif, section gelap, logo di header terang |
| `--color-body` | #4B5563 | Paragraf |
| `--color-muted` | #6B7280 | Teks sekunder, caption |
| `--color-line` | #E3E6EA | Border, divider baris tabel |
| `--color-line-strong` | #D5DAE0 | Border tab dan pill nonaktif |
| `--color-surface` | #F3F4F6 | Latar section abu |
| `--color-media` | #DDE0E5 | Latar kartu foto produk |
| `--color-accent` | #FF5A1F | Tombol utama (teks #0F1114, kontras 6,0:1), label di footer |
| `--color-accent-hover` | #FF7A45 | Hover tombol utama |
| `--color-accent-text` | #C2410C | Label dan link oranye di atas putih (kontras 5,2:1) |
| `--color-night` | #08090B | Footer |
| `--color-logo` | #0F1114 | Logo di header light dan clear |
| `--color-logo-light` | #FFFFFF | Logo di header dark dan footer |

**Tipografi**

- Space Grotesk 500, 600, 700 untuk heading. H1 `clamp(44px, 6vw, 84px)`, line-height 1,0, tracking -0,03em. H2 `clamp(32px, 4vw, 46px)`, line-height 1,08.
- Inter 400, 500, 600 untuk teks. Paragraf 15 sampai 17 px.
- JetBrains Mono 400, 500 untuk SKU, nomor section ("01 / Katalog"), dan label tabel. 12 sampai 13 px, uppercase, tracking 0,08em.

**Layout:** container 1264 px + padding 32 px, padding section 104 px vertikal di desktop. Radius 6 px untuk tombol dan input, 8 px untuk kartu, 999 px untuk tab dan pill. Tombol tinggi 52 px di section, 44 px di header.

**Oranye #FF5A1F tidak dipakai untuk teks kecil di atas putih** (kontras sekitar 3:1). Untuk itu pakai `--color-accent-text`.

| Komponen | Jenis | Catatan |
| --- | --- | --- |
| `Header` | client | Prop `tone`: light, dark, clear. Sticky, tone berubah saat scroll di Beranda, drawer di mobile |
| `Footer` | server | 4 kolom: brand, Produk, Perusahaan, Kontak |
| `Logo` | server | Salin dari `E-Commerce/kirana-parfum`, mask `/brand/allfilldev-logo.png`, warna `currentColor` |
| `ShowcaseCTA` | client | Salin dari `E-Commerce/bingkis-hampers`, render setelah `<Footer />`, keyframes `wa-ring` |
| `LanguageSwitch` | server | Link ke path yang sama di locale lain |
| `SectionHeading` | server | Nomor section, judul, lead |
| `Button` | server | Varian `primary` (oranye) dan `outline` |
| `SpecStats` | server | 4 angka spek (hero dan detail) |
| `ProductCard` | server | Foto, SKU, nama, 3 atribut, link |
| `CategoryTabs` | client | Filter kartu, sinkron dengan `?kategori=` di `/produk` |
| `SpecTable` | server | Tabel parameter, dipakai di Beranda, Detail, dan PDF (data yang sama) |
| `GradeTable` | server | Tabel grade produk |
| `OrderSteps` | server | 6 langkah alur order |
| `PackagingCard` | server | Foto, nama, isi |
| `FaqList` | server | `<details name>` tanpa JS |
| `ProductGallery` | client | Foto utama + thumbnail |
| `VariantPicker` | client | Pill grade dan ukuran, menulis ke query string |
| `QuoteForm` | client | Formulir dan submit ke wa.me |
| `MapEmbed` | server | iframe Google Maps, `loading="lazy"` |
| `Breadcrumb` | server | Ikut menulis JSON-LD BreadcrumbList |

## Aset gambar

Semua 21 foto yang dipakai Beranda dan Detail dengan Hero A sudah ada sebagai webp di canvas, jadi tahap 4 (prompt aset) hanya perlu untuk produk yang belum punya foto. File mentah tetap di `Company-Profile/_assets/nyala/`, di luar repo. Ukuran akhir di tabel adalah perkiraan 2x slot mockup dan dikunci saat tahap 6.

| Folder | File | Dipakai di | Jumlah | Ukuran akhir |
| --- | --- | --- | --- | --- |
| `hero/` | `hero-bara.webp` | Hero A Beranda | 1 | 2560 × 1440 |
| `produk/` | `ny-br-01.webp`, `ny-br-02`, `ny-br-03`, `ny-ar-01`, `ny-kp-01`, `ny-ol-01` | Kartu katalog, foto utama detail, produk serupa | 6 | 1200 × 1200 |
| `produk/` | `ny-br-01-tekstur.webp`, `-menyala`, `-abu` | Galeri detail Briket Shisha Kubus | 3 | 1200 × 1200 |
| `layanan/` | `oem.webp`, `ekspor.webp`, `rnd.webp` | Kartu OEM, Ekspor, R&D | 3 | 1200 × 800 |
| `mutu/` | `uji-lab.webp` | Section 04 Mutu | 1 | 1200 × 1500 |
| `kemasan/` | `box-1kg.webp`, `pouch-5kg`, `corrugated-10kg`, `master-box` | Section Kemasan dan kemasan di detail | 4 | 800 × 800 |
| `panduan/` | `baca-spek.webp`, `arang-granular`, `dokumen-ekspor` | Kartu panduan dan foto artikel | 3 | 1600 × 900 |

**Perlu dibuat:** packshot 5 produk tambahan kalau katalog jadi 11 produk, dengan gaya yang sama dengan 6 foto produk yang ada. Hero B, C, D tidak dipakai kalau Hero A final.

**Alt text:** foto produk di mockup masih ber-alt "Ilustrasi ...", padahal sudah foto. Alt ditulis ulang per locale di `products.ts`, misalnya "Briket shisha kubus dari batok kelapa". Foto dekoratif hero memakai `alt=""`.

**Tidak perlu gambar:** logo (mask PNG All Fill Dev), peta (iframe), OG image (dibuat oleh `opengraph-image.tsx` dari teks dan warna tema).

## SEO, performa, aksesibilitas

Target angkanya ada di Tujuan; bagian ini mendaftar cara mencapainya.

**SEO**

- `generateMetadata` per halaman: title, description, canonical, `alternates.languages` (id, en, x-default ke ID), Open Graph dari `opengraph-image.tsx`.
- `metadataBase` dari `site.url` (`https://temaN.allfilldev.com`).
- `sitemap.ts` berisi semua route kedua locale. `robots.ts` mengizinkan semua dan menunjuk sitemap.
- JSON-LD: `Organization` di layout, `Product` di detail (tanpa `offers` karena tidak ada harga), `BreadcrumbList` di detail dan artikel, `FAQPage` di Beranda.
- Satu H1 per halaman, urutan heading tidak loncat.

**Performa**

- Semua halaman statis, tidak ada data fetching saat request.
- Hanya foto hero yang `priority`. Foto lain lazy dengan `sizes` sesuai grid, misalnya `(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw` untuk kartu produk.
- Iframe peta lazy dan baru dimuat saat mendekati viewport.
- Font self-host dengan `display: swap` dan subset Latin. Hanya bobot yang dipakai.
- JS client terbatas pada island kecil. Tidak ada library animasi atau carousel.
- Animasi Beranda: reveal saat scroll lewat `RevealObserver` (satu IntersectionObserver, atribut `data-reveal`, transisi CSS opacity dan translate) dan animasi masuk hero CSS murni. H1 hero (elemen LCP) dan foto hero tidak dianimasikan, karena elemen LCP yang mulai dari opacity 0 membuat Lighthouse gagal mengukur LCP.

**Aksesibilitas**

- Kontras teks sesuai tabel token. Oranye #FF5A1F tidak untuk teks kecil di atas putih.
- Target sentuh minimal 44 × 44 px (tombol, tab, pill, toggle bahasa sudah 44 px di mockup).
- Tab kategori memakai `role="tablist"` dan bisa dipakai keyboard. Pill grade dan ukuran berupa radio group.
- Formulir: setiap input punya `<label>`, pesan error terhubung lewat `aria-describedby`, fokus pindah ke field pertama yang error.
- Drawer mobile mengunci scroll, menutup dengan Esc, dan mengembalikan fokus ke tombol menu.
- Tabel spek memakai `<th scope>` dan bisa digeser horizontal di layar sempit tanpa memotong isi.
- Hormati `prefers-reduced-motion` untuk transisi header, animasi `wa-ring`, reveal saat scroll, dan animasi masuk hero. Tanpa JS, konten reveal tetap tampil (`@media (scripting: enabled)`).

## Deploy dan milestone

Pekerjaan dibagi 6 milestone dengan 3 titik review. Deploy memakai pola aaPanel dan pm2 yang sama dengan tema lain, tanpa menyentuh app yang sudah jalan.

| No | Milestone | Isi | Selesai jika | Berhenti untuk |
| --- | --- | --- | --- | --- |
| 1 | Fondasi | Scaffold dari pola Karsa, token `@theme`, font, Logo, Header 3 tone, Footer, ShowcaseCTA, middleware locale, tipe konten | `pnpm build` lolos, header dan footer cocok dengan mockup di 1440 px, `/` dan `/en` terbuka | - |
| 2 | Beranda | 9 section, CategoryTabs, FAQ, peta, QuoteForm | Semua anchor menu jalan, pesan WhatsApp terisi benar | Review Alan |
| 3 | Produk | `/produk`, `/produk/[slug]` semua SKU, galeri, VariantPicker, PDF spek | Prefill formulir dari detail benar, PDF terunduh untuk tiap SKU | Review Alan |
| 4 | Konten tambahan | Panduan dan 3 artikel, 404, teks EN, metadata dan JSON-LD | Sitemap memuat semua route, Rich Results Test tanpa error | - |
| 5 | Aset dan QA | Crop dan webp (tahap 6), tabel Gambar di README, Lighthouse, screenshot desktop dan mobile | Semua kriteria sukses di bagian Tujuan tercentang | Review Alan |
| 6 | Deploy | Langkah di bawah | `curl -I` 200, header `x-powered-by: Next.js`, SSL aktif | - |

README berisi: Stack, Jalankan, Halaman, Ubah konten, Gambar (tabel folder, file, ukuran), Deploy.

**Langkah deploy (port 30NN mengikuti nomor tema)**

1. Cek port kosong: `ss -ltnp | grep ':30NN'`.
2. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
3. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`. Cek `curl -I http://127.0.0.1:30NN` (200).
4. Backup `/www/server/panel/vhost/nginx/temaN.allfilldev.com.conf`, tambah `location /` setelah baris include extension dengan `proxy_pass http://127.0.0.1:30NN` dan header yang disalin dari conf tema7. Tidak memakai tab Reverse proxy aaPanel.
5. Komentari blok cache statis aaPanel (`gif|jpg|jpeg|png|bmp|swf` dan `js|css`), kalau tidak CSS dan JS 404.
6. `nginx -t && nginx -s reload`, cek header `x-powered-by: Next.js`.
7. Pasang SSL Let's Encrypt di aaPanel. Halaman "Congratulations" berarti blok proxy belum ada.

Tidak pernah menjalankan `pm2 update` atau me-restart app lain.

## Keputusan terbuka

Tujuh hal perlu jawaban Alan sebelum milestone 1. PRD di atas sudah ditulis memakai rekomendasi, jadi cukup coret yang tidak disetujui.

| No | Pertanyaan | Rekomendasi | Kalau berbeda |
| --- | --- | --- | --- |
| 1 | Hero mana yang final: A Bara penuh, B Pabrik, C Lembar spek, D Foto terang? | A, karena Beranda di mockup sudah memakainya | Hanya komponen Hero dan tone awal header yang berubah |
| 2 | Nomor tema, subdomain, dan port? | Belum diketahui, status tema compro tidak tercatat | `site.url`, nama pm2, port, dan conf nginx menunggu jawaban ini |
| 3 | Katalog 11 produk atau 6? Mockup menulis "Lihat 11 produk lengkap", data baru 6. | 11. Tambahan: NY-AR-02 Arang Batok Granular (sudah disebut di artikel panduan), NY-AR-03 Arang Batok Bubuk, NY-KP-02 Kopra Mill, NY-OL-02 Gula Kelapa, NY-OL-03 Minyak Kelapa Murni. Angka spek ditulis sebagai acuan. | 6 produk, tombol jadi "Lihat semua produk", tidak perlu 5 packshot baru |
| 4 | EN ikut saat launch? | Ya. Tombol ID / EN sudah ada di mockup dan relevan untuk pembeli ekspor. Claude menerjemahkan, Alan cek. | ID dulu, struktur `[locale]` tetap, tombol bahasa disembunyikan |
| 5 | Halaman panduan dibangun? | Ya, 3 artikel pendek sekitar 400 kata supaya kartu tidak mati | Section 06 Panduan dihapus dari Beranda |
| 6 | PDF spek dibuat bagaimana? | Route handler @react-pdf/renderer, satu sumber data dengan halaman | Script yang menulis PDF statis ke `public/spesifikasi/` |
| 7 | Header sticky dan berganti tone saat scroll? Mockup belum menunjukkan perilaku scroll. | Ya, dark di atas hero lalu light | Header statis dengan tone tetap per halaman |

Link marketplace eceran di halaman detail disembunyikan secara default karena tidak ada toko nyata. Bisa diaktifkan dengan mengisi `site.marketplaceUrl`.
