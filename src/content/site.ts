import type { L } from '@/lib/i18n'

/**
 * Identitas dan kontak situs. Ganti blok ini untuk rebrand.
 * TODO sebelum deploy: isi nomor tema (temaN) dan port (30NN), lihat README bagian Deploy.
 */
export const site = {
  name: 'Nyala',
  legalName: 'Nyala',
  url: 'https://temaN.allfilldev.com',
  tagline: {
    id: 'Pabrik arang dan olahan kelapa',
    en: 'Coconut charcoal and coconut products manufacturer',
  } satisfies L,
  description: {
    id: 'Nyala memproduksi briket, arang batok, kopra, dan olahan kelapa untuk pembeli grosir, distributor, dan klien OEM.',
    en: 'Nyala manufactures briquettes, shell charcoal, copra, and coconut products for wholesale buyers, distributors, and OEM clients.',
  } satisfies L,
  contact: {
    whatsapp: '62895326422692',
    whatsappDisplay: '+62 895-3264-22692',
    email: 'info@allfilldev.com',
    address: 'Pd. Bukit Agung No.1 Blok H, Sumurboto, Banyumanik, Semarang',
    addressParts: {
      street: 'Pd. Bukit Agung No.1 Blok H, Sumurboto',
      locality: 'Semarang',
      region: 'Jawa Tengah',
      country: 'ID',
    },
    hours: {
      id: 'Senin sampai Sabtu, 07.00 sampai 22.00 WIB',
      en: 'Monday to Saturday, 07:00 to 22:00 WIB',
    } satisfies L,
    mapsUrl: 'https://maps.app.goo.gl/rhZBkKp7CNydwZQh7',
    mapsEmbed:
      'https://www.google.com/maps?q=Pd.+Bukit+Agung+Sumurboto+Banyumanik+Semarang&output=embed',
    instagram: '@allfilldev',
    instagramUrl: 'https://www.instagram.com/allfilldev',
  },
  /** Link toko eceran. Kosong berarti tombol marketplace tidak tampil. */
  marketplaceUrl: '' as string,
  /** Penyedia tema, untuk ShowcaseCTA dan kredit footer. */
  studio: {
    name: 'All Fill Dev',
    url: 'https://allfilldev.com',
    whatsapp: '62895326422692',
  },
} as const
