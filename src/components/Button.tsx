import Link from 'next/link'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'outline' | 'outline-light'
type Size = 'md' | 'sm'

interface ButtonProps {
  href: string
  children: ReactNode
  variant?: Variant
  size?: Size
  arrow?: boolean
  className?: string
  /** Buka di tab baru (WhatsApp, Maps). */
  external?: boolean
  download?: boolean
}

const base =
  'inline-flex items-center justify-center gap-2.5 rounded-[var(--radius-btn)] font-semibold no-underline transition-colors whitespace-nowrap'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-ink hover:bg-accent-hover',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/50 text-white hover:bg-white hover:text-ink',
}

const sizes: Record<Size, string> = {
  md: 'h-[52px] px-6 text-base',
  sm: 'h-11 px-5 text-[15px]',
}

export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

/** Tombol berbentuk link. Link internal memakai next/link, sisanya <a>. */
export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className = '',
  external = false,
  download = false,
}: ButtonProps) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  const content = (
    <>
      {children}
      {arrow && <ArrowIcon />}
    </>
  )
  const isPlainAnchor =
    external || download || /^(https?:|mailto:|tel:|#)/.test(href) || href.startsWith('/spesifikasi/')

  if (isPlainAnchor) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...(download ? { download: '' } : {})}
      >
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  )
}
