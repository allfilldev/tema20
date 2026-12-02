import Image from 'next/image'
import type { CSSProperties } from 'react'
import { Button } from '@/components/Button'
import { SpecStats } from '@/components/SpecStats'
import { hero } from '@/content/home'
import { ui } from '@/content/ui'
import { t, type Locale } from '@/lib/i18n'

/** Hero A "Bara penuh": foto full-bleed setinggi viewport, header dark di atasnya. */
export function Hero({ locale }: { locale: Locale }) {
  return (
    <section
      id="hero"
      className="relative flex min-h-[680px] flex-col overflow-hidden bg-night text-white lg:h-svh lg:max-h-[960px]"
    >
      <Image
        src={hero.image}
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-[70%_50%]"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-[image:var(--hero-overlay)]" />

      <div className="relative flex flex-1 items-center pt-[72px]">
        <div className="wrap py-16 lg:py-0">
          <p className="hero-in eyebrow mb-5 flex items-center gap-2.5 text-accent-hover">
            <span aria-hidden="true" className="h-2.5 w-2.5 bg-accent" />
            {t(hero.eyebrow, locale)}
          </p>
          <h1 className="h1-display m-0 max-w-[820px]">{t(hero.title, locale)}</h1>
          <p style={{ '--reveal-i': 1 } as CSSProperties} className="hero-in mt-6 mb-0 max-w-[560px] text-lg leading-relaxed text-white/80">{t(hero.lead, locale)}</p>
          <div style={{ '--reveal-i': 2 } as CSSProperties} className="hero-in mt-9 flex flex-wrap gap-3">
            <Button href="#penawaran" arrow className="h-[54px] px-[26px]">
              {t(ui.requestQuote, locale)}
            </Button>
            <Button href="#katalog" variant="outline-light" className="h-[54px] px-[26px]">
              {t(ui.viewCatalog, locale)}
            </Button>
          </div>
        </div>
      </div>

      <div style={{ '--reveal-i': 3 } as CSSProperties} className="hero-in relative border-t border-white/14 bg-night/60 backdrop-blur-md">
        <div className="wrap">
          <SpecStats stats={hero.stats} locale={locale} variant="hero" />
        </div>
      </div>
    </section>
  )
}
