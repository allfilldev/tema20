import Link from 'next/link'
import { site } from '@/content/site'
import { JsonLd } from './JsonLd'

export interface Crumb {
  label: string
  /** Path publik (sudah dengan prefix locale). Kosong untuk halaman aktif. */
  href?: string
}

/** Breadcrumb yang juga menulis JSON-LD BreadcrumbList. */
export function Breadcrumb({ items, label }: { items: Crumb[]; label: string }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: new URL(c.href, site.url).toString() } : {}),
    })),
  }

  return (
    <nav aria-label={label} className="wrap py-5 font-mono text-[13px] text-muted">
      <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
        {items.map((c, i) => (
          <li key={i} className="flex items-center gap-2">
            {c.href ? (
              <Link href={c.href} className="text-body no-underline hover:text-accent-text">
                {c.label}
              </Link>
            ) : (
              <span className={i === items.length - 1 ? 'text-ink' : ''} aria-current={i === items.length - 1 ? 'page' : undefined}>
                {c.label}
              </span>
            )}
            {i < items.length - 1 && <span aria-hidden="true">/</span>}
          </li>
        ))}
      </ol>
      <JsonLd data={jsonLd} />
    </nav>
  )
}
