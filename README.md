# Nyala

Tema showcase All Fill Dev: company profile B2B untuk pabrik arang dan olahan kelapa fiktif. Katalog, lembar spesifikasi, dan formulir penawaran yang dikirim ke WhatsApp. Tanpa harga, keranjang, database, atau CMS. Spesifikasi lengkap ada di [`Docs/PRD.md`](Docs/PRD.md).

## Stack

| Lapisan | Pilihan |
| --- | --- |
| Framework | Next.js 15.5 (App Router), semua halaman SSG |
| UI | React 19, Server Components; client hanya untuk Header, CategoryTabs, ProductGallery, VariantPicker, QuoteForm, QuoteLink, ShowcaseCTA, RevealObserver |
| Animasi | Tanpa library: reveal saat scroll di Beranda (`data-reveal` lewat `revealAttrs()` di `src/lib/reveal.ts` + `RevealObserver`), CSS di `globals.css` |
| Bahasa | TypeScript 5.9 |
| Styling | Tailwind CSS 4, token di blok `@theme` `src/app/globals.css` |
| Font | Space Grotesk, Inter, JetBrains Mono, self-host di `src/fonts` |
| PDF | @react-pdf/renderer, dibuat saat build |
| Gambar | next/image + sharp, sumber webp di `public/images` |
| i18n | Tanpa library: segment `[locale]` + `src/middleware.ts` (ID di root, EN di `/en`) |

## Jalankan

Butuh Node.js ≥ 18.18 dan pnpm (lockfile v9, cocok untuk pnpm 9 ke atas).

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # wajib lolos tanpa error TypeScript dan ESLint
pnpm start -p 3000
pnpm lint
pnpm images       # crop dan konversi foto mentah ke public/images (lihat Gambar)
```

## Halaman

| Route | Isi |
| --- | --- |
| `/`, `/en` | Beranda: hero, katalog unggulan, layanan, alur order, mutu, kemasan, panduan, FAQ, kantor, formulir penawaran |
| `/produk` | Katalog 11 produk, filter `?kategori=briket\|arang\|kopra\|olahan` |
| `/produk/[slug]` | Detail produk, pilihan grade dan ukuran disimpan di `?grade=&ukuran=` |
| `/panduan`, `/panduan/[slug]` | Daftar dan 3 artikel |
| `/spesifikasi/[SKU]` | PDF lembar spesifikasi, misalnya `/spesifikasi/NY-BR-01` |
| `/sitemap.xml`, `/robots.txt` | SEO teknis |
| Path lain | Halaman 404 bermerek |

Formulir penawaran (`#penawaran` di Beranda) menerima prefill lewat query string: `produk` (slug), `grade` (`premium`, `standar`, `domestik`), `ukuran` (mm), `topik` (`oem`, `ekspor`, `rnd`, `kemasan`, `sampel`). Kirim membuka `wa.me` dengan pesan terisi; baris kosong tidak ikut.

## Ubah konten

Semua teks, produk, dan kontak ada di `src/content`, dalam dua bahasa (tipe `L` = `{ id, en }`). Komponen tidak berisi teks.

| File | Isi |
| --- | --- |
| `site.ts` | Nama, URL situs, kontak, `marketplaceUrl` (kosong = tombol marketplace tidak tampil) |
| `products.ts` | 11 produk: spek, grade, ukuran, kemasan, FAQ, foto |
| `specs.ts` | Label parameter dan satuan yang dipakai ulang |
| `catalog.ts` | Kategori, label tab, teks halaman katalog |
| `home.ts` | Hero dan judul section Beranda |
| `services.ts` | Layanan OEM, Ekspor, R&D dan topik formulir |
| `orderFlow.ts`, `quality.ts`, `packaging.ts`, `faq.ts` | Section Beranda |
| `guides.ts` | Artikel panduan (paragraf dan subjudul) |
| `ui.ts` | Menu, label tombol, label formulir, format pesan WhatsApp |

Angka spek disimpan sebagai angka dan diformat per locale (`7.000` di ID, `7,000` di EN). Warna ada di `@theme` `globals.css`; ganti token di sana, bukan di komponen.

Setelah mengubah `products.ts`, jalankan `pnpm build`: halaman detail, PDF, sitemap, dan JSON-LD ikut terbarui.

## Gambar

Foto mentah disimpan di luar repo, di `../Company-Profile/_assets/nyala/<folder>/` (atau path lain lewat `ASSET_DIR`). `pnpm images` meng-crop tiap file ke rasio slot dan memperkecilnya ke ukuran target. Foto yang lebih kecil dari target tidak diperbesar.

| Folder | File | Dipakai di | Target | Ukuran sekarang |
| --- | --- | --- | --- | --- |
| `hero/` | `hero-bara.webp` | Hero Beranda | 2560 × 1440 | 1365 × 768 |
| `produk/` | `ny-br-01`, `ny-br-02`, `ny-br-03`, `ny-ar-01`, `ny-kp-01`, `ny-ol-01` | Kartu katalog, foto utama detail | 1200 × 1200 | 1000 sampai 1024 persegi |
| `produk/` | `ny-br-01-tekstur`, `-menyala`, `-abu` | Galeri detail Briket Shisha Kubus | 1200 × 1200 | 800 × 800 |
| `produk/` | `ny-ar-02`, `ny-ar-03`, `ny-kp-02`, `ny-ol-02`, `ny-ol-03` | 5 produk tambahan | 1200 × 1200 | Belum ada, sementara memakai foto sekategori |
| `layanan/` | `oem`, `ekspor`, `rnd` | Kartu layanan | 1200 × 900 | 1024 × 768 |
| `mutu/` | `uji-lab.webp` | Section Mutu | 1600 × 900 | 1365 × 768 |
| `kemasan/` | `box-1kg`, `pouch-5kg`, `corrugated-10kg`, `master-box` | Kemasan Beranda dan detail | 800 × 800 | 800 × 800 |
| `panduan/` | `baca-spek`, `arang-granular`, `dokumen-ekspor` | Kartu dan foto artikel | 1600 × 900 | 1200 × 675 |

Prompt untuk 5 packshot tambahan dan langkah memasangnya ada di [`Docs/prompt-aset.md`](Docs/prompt-aset.md).

Tidak butuh file gambar: logo (mask `public/brand/allfilldev-logo.png`, warna mengikuti `currentColor`), peta (iframe Google Maps), OG image (`src/app/[locale]/opengraph-image.tsx`), favicon (`public/icon.svg`, `favicon.ico`, `apple-icon.png`). Font PDF dan OG image (TTF lengkap dengan glyph ≥ ≤) ada di `src/lib/pdf/fonts`.

## Deploy

aaPanel + pm2 di belakang Nginx, tanpa menyentuh app lain di VPS.

> Sebelum deploy, isi nomor tema dan port: ganti `temaN` di `src/content/site.ts` (`url`) dan `30NN` di langkah di bawah.

1. Cek port kosong: `ss -ltnp | grep ':30NN'`.
2. Di `/www/wwwroot/temaN.allfilldev.com`: `pnpm install --frozen-lockfile && pnpm build`.
3. `pm2 start node_modules/next/dist/bin/next --name temaN-allfilldev -- start -p 30NN -H 127.0.0.1`, lalu `pm2 save`. Cek `curl -I http://127.0.0.1:30NN` (200).
4. Backup `/www/server/panel/vhost/nginx/temaN.allfilldev.com.conf`, tambah `location /` setelah baris include extension dengan `proxy_pass http://127.0.0.1:30NN` dan header yang disalin dari conf tema7. Tidak memakai tab Reverse proxy aaPanel.
5. Komentari blok cache statis aaPanel (`gif|jpg|jpeg|png|bmp|swf` dan `js|css`), kalau tidak CSS dan JS 404.
6. `nginx -t && nginx -s reload`, cek header `x-powered-by: Next.js`.
7. Pasang SSL Let's Encrypt di aaPanel. Halaman "Congratulations" berarti blok proxy belum ada.

Jangan pernah menjalankan `pm2 update` atau me-restart app lain.

Update konten setelah live: `git pull && pnpm install --frozen-lockfile && pnpm build && pm2 restart temaN-allfilldev`.
