'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, type ReactNode } from 'react'
import type { Locale } from '@/lib/i18n'
import { quoteHref } from '@/lib/quote'

interface QuoteLinkProps {
  locale: Locale
  slug: string
  className?: string
  children: ReactNode
}

function LinkWithParams({ locale, slug, className, children }: QuoteLinkProps) {
  const params = useSearchParams()
  return (
    <Link
      href={quoteHref(locale, { produk: slug, grade: params.get('grade'), ukuran: params.get('ukuran') })}
      className={className}
    >
      {children}
    </Link>
  )
}

/**
 * Link "Minta penawaran" dari halaman detail. Membawa produk plus grade dan ukuran
 * yang dipilih di VariantPicker (dibaca dari query string halaman ini).
 */
export function QuoteLink(props: QuoteLinkProps) {
  return (
    <Suspense
      fallback={
        <Link href={quoteHref(props.locale, { produk: props.slug })} className={props.className}>
          {props.children}
        </Link>
      }
    >
      <LinkWithParams {...props} />
    </Suspense>
  )
}
