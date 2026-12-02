import type { ReactNode } from 'react'
import { revealAttrs } from '@/lib/reveal'

interface SectionHeadingProps {
  /** Nomor section, misalnya "01". Kosong berarti hanya label. */
  number?: string
  label: string
  title: ReactNode
  lead?: ReactNode
  id?: string
  tone?: 'light' | 'dark'
  as?: 'h1' | 'h2'
  className?: string
  /** Muncul halus saat di-scroll (dipakai di Beranda). */
  reveal?: boolean
}

/** Heading section: "01 / Katalog", judul, dan lead di kanan. */
export function SectionHeading({
  number,
  label,
  title,
  lead,
  id,
  tone = 'light',
  as: Tag = 'h2',
  className = '',
  reveal = false,
}: SectionHeadingProps) {
  const dark = tone === 'dark'
  return (
    <div {...(reveal ? revealAttrs() : {})} className={`flex flex-wrap items-end justify-between gap-x-16 gap-y-6 ${className}`}>
      <div className="min-w-0 flex-[1_1_520px]">
        <p className={`eyebrow mb-4 ${dark ? 'text-accent-hover' : 'text-accent-text'}`}>
          {number ? `${number} / ${label}` : label}
        </p>
        <Tag id={id} className={Tag === 'h1' ? 'h1-display' : 'h2-display'}>
          {title}
        </Tag>
      </div>
      {lead && (
        <p
          className={`m-0 flex-[0_1_420px] text-[17px] leading-relaxed ${dark ? 'text-white/75' : 'text-body'}`}
        >
          {lead}
        </p>
      )}
    </div>
  )
}
