import type { CSSProperties } from 'react'

/**
 * Atribut reveal saat scroll. Elemen muncul halus saat masuk viewport lewat
 * RevealObserver; `i` menunda transisi (i × 80 ms) untuk efek berurutan.
 * Tanpa JS, browser lama, atau reduced motion, elemen langsung tampil.
 */
export function revealAttrs(i = 0) {
  return { 'data-reveal': '', style: { '--reveal-i': i } as CSSProperties }
}
