import path from 'node:path'
import { Document, Font, Page, StyleSheet, Text, View, renderToBuffer } from '@react-pdf/renderer'
import { getPackaging } from '@/content/packaging'
import { specFootnote, type Product } from '@/content/products'
import { site } from '@/content/site'
import { specLabel, type SpecKey } from '@/content/specs'
import { formatSpec, specTableRows } from '@/lib/format'

// Font TTF lengkap (punya glyph ≥ dan ≤). Hanya dibaca saat build.
const fontDir = path.join(process.cwd(), 'src/lib/pdf/fonts')
Font.register({
  family: 'Inter',
  fonts: [
    { src: path.join(fontDir, 'Inter400.ttf'), fontWeight: 400 },
    { src: path.join(fontDir, 'Inter600.ttf'), fontWeight: 600 },
  ],
})
Font.register({
  family: 'JetBrains Mono',
  fonts: [
    { src: path.join(fontDir, 'JetBrainsMono400.ttf'), fontWeight: 400 },
    { src: path.join(fontDir, 'JetBrainsMono500.ttf'), fontWeight: 500 },
  ],
})
Font.register({ family: 'Space Grotesk', src: path.join(fontDir, 'SpaceGrotesk600.ttf'), fontWeight: 600 })
Font.registerHyphenationCallback((word) => [word])

// Warna disalin dari token @theme (PDF tidak membaca CSS).
const c = {
  ink: '#0F1114',
  body: '#4B5563',
  muted: '#6B7280',
  line: '#E3E6EA',
  surface: '#F3F4F6',
  accent: '#FF5A1F',
  accentText: '#C2410C',
}

const s = StyleSheet.create({
  page: { paddingTop: 30, paddingBottom: 52, paddingHorizontal: 44, fontFamily: 'Inter', fontSize: 9.5, color: c.ink },
  bar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: c.ink, color: '#F3F4F6', paddingVertical: 10, paddingHorizontal: 14, borderRadius: 4 },
  mono: { fontFamily: 'JetBrains Mono' },
  eyebrow: { fontFamily: 'JetBrains Mono', fontSize: 8, letterSpacing: 0.8, textTransform: 'uppercase', color: c.accentText },
  h1: { fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 22, marginTop: 4 },
  h1en: { fontSize: 12, color: c.muted, marginTop: 2 },
  h2: { fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 11.5, marginTop: 14, marginBottom: 6 },
  p: { fontSize: 9, lineHeight: 1.45, color: c.body },
  stats: { flexDirection: 'row', borderWidth: 1, borderColor: c.line, borderRadius: 4, marginTop: 12 },
  stat: { flex: 1, paddingVertical: 8, paddingHorizontal: 10, borderRightWidth: 1, borderRightColor: c.line },
  statValue: { fontFamily: 'JetBrains Mono', fontWeight: 500, fontSize: 11 },
  statLabel: { fontSize: 7.5, color: c.muted, marginTop: 3 },
  th: { flexDirection: 'row', backgroundColor: c.surface, borderTopLeftRadius: 4, borderTopRightRadius: 4 },
  tr: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: c.line },
  cell: { paddingVertical: 3.5, paddingHorizontal: 8 },
  thText: { fontWeight: 600, fontSize: 8.5 },
  small: { fontSize: 8.5 },
  table: { borderWidth: 1, borderColor: c.line, borderRadius: 4 },
  footer: { position: 'absolute', left: 44, right: 44, bottom: 28, flexDirection: 'row', justifyContent: 'space-between', fontSize: 7.5, color: c.muted, borderTopWidth: 1, borderTopColor: c.line, paddingTop: 8 },
})

/** Label dwibahasa "ID / EN". */
const bi = (l: { id: string; en: string }) => (l.id === l.en ? l.id : `${l.id} / ${l.en}`)

function SpecSheet({ product }: { product: Product }) {
  const rows = specTableRows(product.specs, 'id')
  const gradeKeys = product.grades?.[0]?.specs.map((g) => g.key) ?? []

  return (
    <Document title={`${product.name.id} (${product.sku}) · ${site.name}`} author={site.name} subject="Lembar spesifikasi / Specification sheet" language="id">
      <Page size="A4" style={s.page}>
        <View style={s.bar}>
          <Text style={{ fontFamily: 'Space Grotesk', fontWeight: 600, fontSize: 13 }}>{site.name}</Text>
          <Text style={[s.mono, { fontSize: 8, letterSpacing: 0.8 }]}>LEMBAR SPESIFIKASI / SPECIFICATION SHEET</Text>
          <Text style={[s.mono, { fontSize: 9, color: c.accent }]}>{product.sku}</Text>
        </View>

        <View style={{ marginTop: 12 }}>
          <Text style={s.eyebrow}>{bi(product.material)}</Text>
          <Text style={s.h1}>{product.name.id}</Text>
          {product.name.en !== product.name.id && <Text style={s.h1en}>{product.name.en}</Text>}
          <Text style={[s.p, { marginTop: 10 }]}>{product.summary.id}</Text>
          <Text style={[s.p, { marginTop: 4, color: c.muted }]}>{product.summary.en}</Text>
        </View>

        <View style={s.stats}>
          {product.stats.map((st, i) => (
            <View key={st.key} style={[s.stat, i === product.stats.length - 1 ? { borderRightWidth: 0 } : {}]}>
              <Text style={s.statValue}>{formatSpec(st.value, 'id')}</Text>
              <Text style={s.statLabel}>{bi(st.label)}</Text>
            </View>
          ))}
        </View>

        <Text style={s.h2}>Spesifikasi acuan / Reference specifications</Text>
        <Text style={[s.p, { marginBottom: 8 }]}>{product.specIntro.id}</Text>
        <View style={s.table}>
          <View style={s.th}>
            <Text style={[s.cell, s.thText, { flex: 2.2 }]}>Parameter</Text>
            <Text style={[s.cell, s.thText, { flex: 1.4 }]}>Nilai acuan / Value</Text>
            <Text style={[s.cell, s.thText, { flex: 1 }]}>Satuan / Unit</Text>
          </View>
          {rows.map((r, i) => (
            <View key={r.key} style={s.tr} wrap={false}>
              <Text style={[s.cell, { flex: 2.2, color: c.body }]}>{bi(product.specs[i].label)}</Text>
              <Text style={[s.cell, s.mono, { flex: 1.4, fontWeight: 500 }]}>{r.value}</Text>
              <Text style={[s.cell, s.mono, { flex: 1 }]}>{r.unit}</Text>
            </View>
          ))}
        </View>

        {product.grades?.length ? (
          <View wrap={false}>
            <Text style={s.h2}>Grade</Text>
            <View style={s.table}>
              <View style={s.th}>
                <Text style={[s.cell, s.thText, { flex: 1.5 }]}>Grade</Text>
                {gradeKeys.map((k) => (
                  <Text key={k} style={[s.cell, s.thText, { flex: 1.6 }]}>
                    {bi(specLabel[k as SpecKey] ?? { id: k, en: k })}
                  </Text>
                ))}
                <Text style={[s.cell, s.thText, { flex: 2.8 }]}>Cocok untuk / Best for</Text>
              </View>
              {product.grades.map((g) => (
                <View key={g.id} style={s.tr}>
                  <Text style={[s.cell, s.small, { flex: 1.5, fontWeight: 600 }]}>{bi(g.name)}</Text>
                  {gradeKeys.map((k) => {
                    const v = g.specs.find((x) => x.key === k)
                    return (
                      <Text key={k} style={[s.cell, s.mono, s.small, { flex: 1.6 }]}>
                        {v ? formatSpec(v.value, 'id') : '-'}
                      </Text>
                    )
                  })}
                  <Text style={[s.cell, s.small, { flex: 2.8, color: c.body }]}>{bi(g.fit)}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        <View style={{ flexDirection: 'row', gap: 16, marginTop: 14 }} wrap={false}>
          <View style={{ flex: 1 }}>
            <Text style={[s.h2, { marginTop: 0 }]}>Kemasan dan order / Packaging and order</Text>
            <Text style={s.p}>
              {[...product.packaging.map((id) => bi(getPackaging(id).short)), 'Kemasan custom / Custom packaging'].join('  ·  ')}
            </Text>
            {product.sizes?.length ? (
              <Text style={[s.p, { marginTop: 3 }]}>Ukuran / Sizes: {product.sizes.join(', ')} mm</Text>
            ) : null}
            <Text style={[s.p, { marginTop: 3 }]}>MOQ: {bi(product.moq)}</Text>
          </View>
          <View style={{ flex: 1, padding: 9, backgroundColor: c.surface, borderRadius: 4, alignSelf: 'flex-start' }}>
            <Text style={[s.p, { fontSize: 8.5 }]}>{specFootnote.id}</Text>
            <Text style={[s.p, { fontSize: 8.5, color: c.muted, marginTop: 2 }]}>{specFootnote.en}</Text>
          </View>
        </View>

        <View style={s.footer} fixed>
          <Text>
            {site.name} · WhatsApp {site.contact.whatsappDisplay} · {site.contact.email}
          </Text>
          <Text render={({ pageNumber, totalPages }) => `${site.url.replace('https://', '')} · ${pageNumber}/${totalPages}`} />
        </View>
      </Page>
    </Document>
  )
}

/** Render PDF lembar spesifikasi satu produk. */
export function renderSpecSheet(product: Product): Promise<Buffer> {
  return renderToBuffer(<SpecSheet product={product} />)
}
