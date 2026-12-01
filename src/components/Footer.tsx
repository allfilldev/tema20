import Link from 'next/link'
import { localePath, t, type Locale } from '@/lib/i18n'
import { categories } from '@/content/catalog'
import { site } from '@/content/site'
import { ui } from '@/content/ui'
import { Logo } from './Logo'

const colTitle = 'eyebrow mb-1 text-xs text-accent'
const linkCls = 'text-[15px] text-[var(--footer-link)] no-underline hover:text-white'

export function Footer({ locale }: { locale: Locale }) {
  const f = ui.footer
  const companyLinks = [
    { label: f.services, href: '/#layanan' },
    { label: f.quality, href: '/#mutu' },
    { label: f.packaging, href: '/#kemasan' },
    { label: f.guides, href: '/panduan' },
    { label: f.faq, href: '/#faq' },
  ]
  const year = 2026

  return (
    <footer className="border-t border-night-line bg-night text-[var(--footer-fg)]">
      <div className="wrap pt-[72px] pb-8">
        <div className="flex flex-wrap gap-x-16 gap-y-12">
          <div className="flex flex-[1.4_1_280px] flex-col gap-5">
            <Link href={localePath(locale, '/')} aria-label={t(ui.homeLabel, locale)} className="w-fit text-logo-light">
              <Logo className="h-[50px] w-[72px]" />
            </Link>
            <p className="m-0 max-w-[340px] text-[15px] leading-relaxed text-[var(--footer-muted)]">
              {t(site.description, locale)}
            </p>
          </div>

          <nav aria-label={t(f.products, locale)} className="flex flex-[1_1_160px] flex-col gap-3">
            <p className={colTitle}>{t(f.products, locale)}</p>
            {categories
              .filter((c) => c.id !== 'semua')
              .map((c) => (
                <Link key={c.id} href={localePath(locale, `/produk?kategori=${c.id}`)} className={linkCls}>
                  {t(c.longLabel, locale)}
                </Link>
              ))}
          </nav>

          <nav aria-label={t(f.company, locale)} className="flex flex-[1_1_160px] flex-col gap-3">
            <p className={colTitle}>{t(f.company, locale)}</p>
            {companyLinks.map((l) => (
              <Link key={l.href} href={localePath(locale, l.href)} className={linkCls}>
                {t(l.label, locale)}
              </Link>
            ))}
          </nav>

          <div className="flex flex-[1.3_1_240px] flex-col gap-3">
            <p className={colTitle}>{t(f.contact, locale)}</p>
            <a
              href={`https://wa.me/${site.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] text-[var(--footer-fg)] no-underline hover:text-white"
            >
              WhatsApp {site.contact.whatsappDisplay}
            </a>
            <a href={`mailto:${site.contact.email}`} className={linkCls}>
              {site.contact.email}
            </a>
            <p className="m-0 text-[15px] leading-normal text-[var(--footer-muted)]">{site.contact.address}</p>
            <p className="m-0 text-[15px] text-[var(--footer-muted)]">{t(site.contact.hours, locale)}</p>
            <a href={site.contact.instagramUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
              Instagram {site.contact.instagram}
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap justify-between gap-3 border-t border-night-line pt-6 text-[13px] text-[var(--footer-meta)]">
          <span>
            © {year} {site.name}. {t(f.rights, locale)}
          </span>
          <a href={site.studio.url} target="_blank" rel="noopener noreferrer" className="font-mono text-[var(--footer-meta)] no-underline hover:text-white">
            {t(f.credit, locale)}
          </a>
        </div>
      </div>
    </footer>
  )
}
