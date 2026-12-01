import type { L } from '@/lib/i18n'
import type { SpecRow, SpecValue } from './products'

/** Satuan yang dipakai berulang. */
export const unit = {
  kcal: { id: 'kkal/kg', en: 'kcal/kg' },
  pct: { id: '%', en: '%' },
  mm: { id: 'mm', en: 'mm' },
  mesh: { id: 'mesh', en: 'mesh' },
  gcm3: { id: 'g/cm³', en: 'g/cm³' },
  min: { id: 'menit', en: 'min' },
} satisfies Record<string, L>

/** Label parameter yang dipakai berulang. */
export const specLabel = {
  calorific: { id: 'Nilai kalor', en: 'Calorific value' },
  ash: { id: 'Kadar abu', en: 'Ash content' },
  ashColor: { id: 'Warna abu', en: 'Ash color' },
  moisture: { id: 'Kadar air', en: 'Moisture' },
  fixedCarbon: { id: 'Karbon terikat', en: 'Fixed carbon' },
  volatile: { id: 'Zat terbang', en: 'Volatile matter' },
  foreign: { id: 'Benda asing', en: 'Foreign matter' },
  size: { id: 'Ukuran', en: 'Size' },
  cubeSize: { id: 'Ukuran kubus', en: 'Cube size' },
  shape: { id: 'Bentuk', en: 'Shape' },
  use: { id: 'Untuk', en: 'Use' },
  grade: { id: 'Grade', en: 'Grade' },
  material: { id: 'Bahan', en: 'Material' },
  process: { id: 'Proses', en: 'Process' },
  packaging: { id: 'Kemasan', en: 'Packaging' },
  particle: { id: 'Ukuran partikel', en: 'Particle size' },
  density: { id: 'Densitas curah', en: 'Bulk density' },
  oil: { id: 'Kadar minyak', en: 'Oil content' },
  ffa: { id: 'Asam lemak bebas', en: 'Free fatty acid' },
  acidity: { id: 'Keasaman', en: 'Acidity' },
  color: { id: 'Warna', en: 'Color' },
  aflatoxin: { id: 'Aflatoksin', en: 'Aflatoxin' },
  sucrose: { id: 'Sukrosa', en: 'Sucrose' },
  burnTime: { id: 'Durasi bakar', en: 'Burn time' },
} satisfies Record<string, L>

export type SpecKey = keyof typeof specLabel

export const ge = (num: number, u?: L): SpecValue => ({ op: '≥', num, unit: u })
export const le = (num: number, u?: L): SpecValue => ({ op: '≤', num, unit: u })
export const eq = (num: number, u?: L): SpecValue => ({ num, unit: u })
export const range = (a: number, b: number, u?: L): SpecValue => ({ range: [a, b], unit: u })
export const txt = (id: string, en: string): SpecValue => ({ text: { id, en } })

/** Baris spek dengan label standar. */
export const row = (key: SpecKey, value: SpecValue): SpecRow => ({ key, label: specLabel[key], value })
