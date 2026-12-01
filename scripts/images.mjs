// Crop dan konversi foto mentah ke public/images (webp).
// Pakai: pnpm images            (sumber default: ../Company-Profile/_assets/nyala)
//        ASSET_DIR=/path pnpm images
//
// Setiap file di-crop ke rasio slot (cover, titik tengah), lalu diperkecil ke ukuran
// target. Foto yang lebih kecil dari target tidak diperbesar, hanya di-crop ke rasionya.
import { existsSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const root = path.dirname(path.dirname(new URL(import.meta.url).pathname))
const src = path.resolve(process.env.ASSET_DIR ?? path.join(root, '..', 'Company-Profile', '_assets', 'nyala'))
const out = path.join(root, 'public', 'images')

/** folder → [ukuran target, daftar file]. Ukuran = 2x slot terbesar di mockup. */
const groups = {
  hero: [[2560, 1440], ['hero-bara']],
  produk: [
    [1200, 1200],
    [
      'ny-br-01', 'ny-br-02', 'ny-br-03', 'ny-ar-01', 'ny-kp-01', 'ny-ol-01',
      'ny-br-01-tekstur', 'ny-br-01-menyala', 'ny-br-01-abu',
      // Packshot tambahan (lihat Docs/prompt-aset.md). Dilewati bila belum ada.
      'ny-ar-02', 'ny-ar-03', 'ny-kp-02', 'ny-ol-02', 'ny-ol-03',
    ],
  ],
  layanan: [[1200, 900], ['oem', 'ekspor', 'rnd']],
  mutu: [[1600, 900], ['uji-lab']],
  kemasan: [[800, 800], ['box-1kg', 'pouch-5kg', 'corrugated-10kg', 'master-box']],
  panduan: [[1600, 900], ['baca-spek', 'arang-granular', 'dokumen-ekspor']],
}

const exts = ['.webp', '.png', '.jpg', '.jpeg']
const rows = []

for (const [folder, [[tw, th], files]] of Object.entries(groups)) {
  mkdirSync(path.join(out, folder), { recursive: true })
  for (const name of files) {
    const input = exts.map((e) => path.join(src, folder, name + e)).find(existsSync)
    if (!input) {
      rows.push([`${folder}/${name}.webp`, '-', 'belum ada, dilewati'])
      continue
    }
    const meta = await sharp(input).metadata()
    const scale = Math.min(1, meta.width / tw, meta.height / th)
    const w = Math.round(tw * scale)
    const h = Math.round(th * scale)
    const target = path.join(out, folder, `${name}.webp`)
    await sharp(input).resize(w, h, { fit: 'cover', position: 'centre' }).webp({ quality: 80, effort: 6 }).toFile(target)
    rows.push([`${folder}/${name}.webp`, `${w}×${h}`, scale < 1 ? `sumber ${meta.width}×${meta.height} lebih kecil dari target ${tw}×${th}` : 'ok'])
  }
}

console.log(`Sumber: ${src}\n`)
for (const [file, size, note] of rows) console.log(`${file.padEnd(34)} ${size.padEnd(11)} ${note}`)
