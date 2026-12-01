import localFont from 'next/font/local'

export const spaceGrotesk = localFont({
  src: [
    // Heading hanya memakai bobot 600.
    { path: './space-grotesk-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-space-grotesk',
  display: 'swap',
  fallback: ['system-ui', 'sans-serif'],
})

export const inter = localFont({
  src: [
    { path: './inter-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './inter-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './inter-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
  // Tidak di-preload supaya bandwidth awal dipakai foto LCP. Fallback Arial sudah
  // disesuaikan metriknya oleh next/font, jadi pergantian font tidak menggeser layout.
  preload: false,
  fallback: ['system-ui', 'sans-serif'],
})

export const jetbrainsMono = localFont({
  src: [
    { path: './jetbrains-mono-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './jetbrains-mono-latin-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false,
  fallback: ['ui-monospace', 'monospace'],
})

export const fontVariables = `${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`
