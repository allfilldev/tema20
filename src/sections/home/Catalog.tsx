import { Button } from '@/components/Button'
import { CategoryTabs } from '@/components/CategoryTabs'
import { ProductCard } from '@/components/ProductCard'
import { SectionHeading } from '@/components/SectionHeading'
import { categories } from '@/content/catalog'
import { catalogSection } from '@/content/home'
import { getFeatured, products } from '@/content/products'
import { ui } from '@/content/ui'
import { revealAttrs } from '@/lib/reveal'
import { localePath, t, type Locale } from '@/lib/i18n'

/** 01 Katalog: 6 kartu unggulan dengan filter kategori tanpa reload. */
export function Catalog({ locale }: { locale: Locale }) {
  const s = catalogSection
  return (
    <section id="katalog" aria-labelledby="katalog-title" className="section-y bg-surface">
      <div className="wrap">
        <SectionHeading
          id="katalog-title"
          number={s.number}
          label={t(s.label, locale)}
          title={t(s.title, locale)}
          lead={s.lead && t(s.lead, locale)}
          reveal
        />
        <CategoryTabs
          ariaLabel={t(ui.catalogTabs, locale)}
          emptyText={t(ui.noProducts, locale)}
          tabs={categories.map((c) => ({ id: c.id, label: t(c.label, locale) }))}
          items={getFeatured().map((p, i) => ({
            key: p.slug,
            category: p.category,
            node: (
              <div {...revealAttrs(i % 3)} className="h-full">
                <ProductCard product={p} locale={locale} />
              </div>
            ),
          }))}
        />
        <div {...revealAttrs()} className="mt-10">
          <Button href={localePath(locale, '/produk')} variant="outline">
            {t(s.viewAll, locale).replace('{n}', String(products.length))}
          </Button>
        </div>
      </div>
    </section>
  )
}
