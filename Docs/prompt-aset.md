# Prompt aset: packshot 5 produk tambahan

Katalog sudah 11 produk, tetapi foto baru ada untuk 6 produk. Sampai packshot di bawah ini selesai, kelima produk memakai foto produk sekategori sebagai pengganti sementara (lihat `images.main` di `src/content/products.ts`).

## Gaya yang harus sama dengan 6 foto yang ada

Diambil dari `ny-br-01`, `ny-ar-01`, `ny-kp-01`, `ny-ol-01`:

- Latar polos abu dingin, seamless, sekitar `#DEE0E5` (sama dengan token `--color-media`, supaya foto menyatu dengan kartu).
- Cahaya studio lembut dari kiri atas, bayangan kontak tipis dan lembut di bawah objek. Tanpa pantulan lantai.
- Sudut kamera tiga perempat, sedikit dari atas (sekitar 20 sampai 30 derajat).
- Objek di tengah, mengisi sekitar 55 sampai 65% lebar bingkai, sisakan ruang di semua sisi.
- Rasio 1:1, minimal 1200 × 1200 px.
- Fotorealistik, tajam, warna natural. Tanpa teks, label, logo, merek, tangan, atau properti lain.

## Prompt

Bagian awal sama untuk kelimanya, lalu tambahkan deskripsi objek.

```text
Product packshot photo, square 1:1, seamless cool light grey background (#DEE0E5),
soft studio lighting from upper left, soft subtle contact shadow, three-quarter view
from slightly above, object centered filling about 60% of the frame, photorealistic,
sharp focus, natural colors, no text, no labels, no logos, no hands, no props.
```

| File | Produk | Objek (tambahkan setelah prompt dasar) |
| --- | --- | --- |
| `ny-ar-02.webp` | NY-AR-02 Arang Batok Granular | A small neat mound of granular coconut shell charcoal, uniform 3 to 5 mm black granules with a slight matte sheen, a few loose granules around the base. |
| `ny-ar-03.webp` | NY-AR-03 Arang Batok Bubuk | A smooth conical heap of fine black coconut shell charcoal powder, very fine matte texture, a light dusting around the base. |
| `ny-kp-02.webp` | NY-KP-02 Kopra Mill | A loose pile of dried copra pieces, off-white to light brown with darker brown edges and some uneven drying marks, more rustic than edible copra. |
| `ny-ol-02.webp` | NY-OL-02 Gula Kelapa | A plain clear glass bowl filled with golden brown granulated coconut sugar, small mound slightly above the rim, a few granules scattered beside the bowl. |
| `ny-ol-03.webp` | NY-OL-03 Minyak Kelapa Murni | A plain clear glass bottle with a black screw cap filled with water-clear virgin coconut oil, no label, same bottle shape as a 250 ml vinegar bottle. |

## Setelah foto jadi

1. Simpan file mentah di `Company-Profile/_assets/nyala/produk/` dengan nama di tabel (png, jpg, atau webp).
2. Jalankan `pnpm images`. Script crop ke 1:1 dan menulis webp ke `public/images/produk/`.
3. Di `src/content/products.ts`, ganti `images.main` kelima produk dari foto pengganti ke file barunya, misalnya `img('ny-ar-02')`, lalu hapus komentar foto sementara.
4. `pnpm build`, cek kartu katalog dan halaman detail kelima produk.
