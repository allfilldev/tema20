'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { CategoryTabs, type TabItem, type TabOption } from './CategoryTabs'

interface Props {
  tabs: TabOption[]
  items: TabItem[]
  ariaLabel: string
  emptyText: string
}

function Synced(props: Props) {
  const params = useSearchParams()
  const fromQuery = params.get('kategori')
  const active = props.tabs.some((t) => t.id === fromQuery) ? (fromQuery as string) : 'semua'

  const onChange = (id: string) => {
    const url = new URL(window.location.href)
    if (id === 'semua') url.searchParams.delete('kategori')
    else url.searchParams.set('kategori', id)
    window.history.replaceState(null, '', url)
  }

  return <CategoryTabs {...props} active={active} onChange={onChange} />
}

/** Tab kategori di /produk yang tersinkron dengan ?kategori=. */
export function CatalogTabsSynced(props: Props) {
  return (
    <Suspense fallback={<CategoryTabs {...props} />}>
      <Synced {...props} />
    </Suspense>
  )
}
