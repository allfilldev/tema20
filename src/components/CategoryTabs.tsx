'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

export interface TabOption {
  id: string
  label: string
}

export interface TabItem {
  key: string
  category: string
  node: ReactNode
}

interface CategoryTabsProps {
  tabs: TabOption[]
  items: TabItem[]
  ariaLabel: string
  emptyText: string
  /** Mode terkontrol (dipakai /produk untuk sinkron ?kategori=). */
  active?: string
  onChange?: (id: string) => void
  /** Id tab "semua produk". */
  allId?: string
  gridClassName?: string
}

/**
 * Tab kategori yang memfilter kartu tanpa reload. Kartu dirender di server dan
 * hanya disembunyikan lewat `hidden`, jadi semua tetap ada di HTML statis.
 */
export function CategoryTabs({
  tabs,
  items,
  ariaLabel,
  emptyText,
  active: controlled,
  onChange,
  allId = 'semua',
  gridClassName = 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3',
}: CategoryTabsProps) {
  const [internal, setInternal] = useState(allId)
  const active = controlled ?? internal
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])

  const select = (id: string) => {
    if (controlled === undefined) setInternal(id)
    onChange?.(id)
  }

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = tabs.length - 1
    let next: number | null = null
    if (e.key === 'ArrowRight') next = index === last ? 0 : index + 1
    else if (e.key === 'ArrowLeft') next = index === 0 ? last : index - 1
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = last
    if (next === null) return
    e.preventDefault()
    tabRefs.current[next]?.focus()
    select(tabs[next].id)
  }

  const visibleCount = items.filter((i) => active === allId || i.category === active).length
  const activeIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab.id === active),
  )

  return (
    <div>
      <div role="tablist" aria-label={ariaLabel} className="mt-10 mb-8 flex flex-wrap gap-2">
        {tabs.map((tab, i) => {
          const selected = i === activeIndex
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`h-11 cursor-pointer rounded-[var(--radius-pill)] border px-[18px] text-sm font-medium transition-colors ${
                selected
                  ? 'border-ink bg-ink text-white'
                  : 'border-line-strong bg-white text-ink hover:border-ink'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${tabs[activeIndex]?.id}`}
        className={gridClassName}
      >
        {items.map((item) => (
          <div key={item.key} hidden={!(active === allId || item.category === active)}>
            {item.node}
          </div>
        ))}
        {visibleCount === 0 && <p className="col-span-full text-body">{emptyText}</p>}
      </div>
    </div>
  )
}
