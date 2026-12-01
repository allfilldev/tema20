import { getProductBySku, products } from '@/content/products'
import { renderSpecSheet } from '@/lib/pdf/SpecSheet'

// PDF dibuat sekali saat `next build`, lalu dilayani sebagai file statis.
export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ sku: p.sku }))
}

export async function GET(_request: Request, { params }: { params: Promise<{ sku: string }> }) {
  const { sku } = await params
  const product = getProductBySku(sku)
  if (!product) return new Response('Not found', { status: 404 })

  const pdf = await renderSpecSheet(product)
  return new Response(new Uint8Array(pdf), {
    headers: {
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename="nyala-${product.sku.toLowerCase()}-spesifikasi.pdf"`,
    },
  })
}
