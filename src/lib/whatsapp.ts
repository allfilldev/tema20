import { site } from '@/content/site'
import { ui } from '@/content/ui'
import type { Locale } from './i18n'

export interface QuoteData {
  name: string
  topic?: string
  product?: { name: string; sku: string }
  grade?: string
  size?: number | string
  quantity: string
  packaging?: string
  notes?: string
}

/** Pesan penawaran sesuai format PRD. Baris kosong tidak ikut dikirim. */
export function buildQuoteMessage(data: QuoteData, locale: Locale): string {
  const m = ui.quote.msg
  const lines: [string, string | undefined][] = [
    [m.name[locale], data.name],
    [m.topic[locale], data.topic],
    [m.product[locale], data.product ? `${data.product.name} (${data.product.sku})` : undefined],
    [m.grade[locale], data.grade],
    [m.size[locale], data.size ? `${data.size} mm` : undefined],
    [m.quantity[locale], data.quantity],
    [m.packaging[locale], data.packaging],
    [m.notes[locale], data.notes],
  ]
  const body = lines
    .filter(([, value]) => value != null && String(value).trim() !== '')
    .map(([label, value]) => `${label}: ${String(value).trim()}`)
    .join('\n')
  return `${m.greeting[locale]}\n\n${body}`
}

/** Link wa.me dengan pesan terisi. */
export function waLink(text?: string, phone: string = site.contact.whatsapp): string {
  return text ? `https://wa.me/${phone}?text=${encodeURIComponent(text)}` : `https://wa.me/${phone}`
}

/** Link "Tanya via WhatsApp", menyebut nama produk bila ada. */
export function askLink(locale: Locale, productName?: string): string {
  const text = productName
    ? ui.askMessage.product[locale].replace('{product}', productName)
    : ui.askMessage.general[locale]
  return waLink(text)
}
