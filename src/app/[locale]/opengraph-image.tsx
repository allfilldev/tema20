import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import { hero } from '@/content/home'
import { site } from '@/content/site'
import { isLocale, locales, t, type Locale } from '@/lib/i18n'
import { formatSpec } from '@/lib/format'

export const alt = 'Nyala'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

const fontDir = path.join(process.cwd(), 'src/lib/pdf/fonts')

// Warna disalin dari token @theme (ImageResponse tidak membaca CSS).
const ink = '#0F1114'
const night = '#08090B'
const accent = '#FF5A1F'
const accentHover = '#FF7A45'

/** OG image dari teks dan warna tema, tanpa foto. */
export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params
  const locale: Locale = isLocale(raw) ? raw : 'id'
  const [display, mono] = await Promise.all([
    readFile(path.join(fontDir, 'SpaceGrotesk600.ttf')),
    readFile(path.join(fontDir, 'JetBrainsMono500.ttf')),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: `linear-gradient(135deg, ${night} 0%, ${ink} 60%, #2A1408 100%)`,
          color: '#FFFFFF',
          fontFamily: 'Space Grotesk',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 40, fontWeight: 600 }}>
            <div style={{ width: 22, height: 22, background: accent }} />
            {site.name}
          </div>
          <div style={{ display: 'flex', fontFamily: 'JetBrains Mono', fontSize: 22, letterSpacing: 2, color: accentHover, textTransform: 'uppercase' }}>
            {t(hero.eyebrow, locale)}
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 68, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>{t(hero.title, locale)}</div>
        <div style={{ display: 'flex', gap: 48, fontFamily: 'JetBrains Mono', fontSize: 26, color: 'rgba(255,255,255,0.8)' }}>
          {hero.stats.slice(0, 3).map((s) => (
            <div key={s.key} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <span style={{ color: '#FFFFFF', fontSize: 34 }}>{formatSpec(s.value, locale)}</span>
              <span style={{ fontSize: 18, color: 'rgba(255,255,255,0.6)' }}>{t(s.label, locale)}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Space Grotesk', data: display, weight: 600, style: 'normal' },
        { name: 'JetBrains Mono', data: mono, weight: 500, style: 'normal' },
      ],
    },
  )
}
