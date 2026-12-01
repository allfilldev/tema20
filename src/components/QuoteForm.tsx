'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useId, useRef, useState, type FormEvent } from 'react'
import { ui } from '@/content/ui'
import { buildQuoteMessage, waLink } from '@/lib/whatsapp'
import { t, type Locale } from '@/lib/i18n'
import { WhatsAppIcon } from './icons'

export interface QuoteProductOption {
  slug: string
  sku: string
  name: string
  sizes?: number[]
  /** Id grade yang tersedia. Kosong berarti pakai daftar grade umum. */
  grades?: string[]
}

export interface QuoteFormProps {
  locale: Locale
  products: QuoteProductOption[]
  /** Semua grade (id → nama), urut sesuai tampilan. */
  grades: { id: string; name: string }[]
  /** Topik (id → nama) untuk ?topik=. */
  topics: Record<string, string>
}

interface Values {
  name: string
  product: string
  grade: string
  size: string
  quantity: string
  packaging: string
  notes: string
  topic: string
}

type Field = 'name' | 'product' | 'quantity'

const empty: Values = { name: '', product: '', grade: '', size: '', quantity: '', packaging: '', notes: '', topic: '' }

function prefill(params: URLSearchParams | null, props: QuoteFormProps): Partial<Values> {
  if (!params) return {}
  const out: Partial<Values> = {}
  const product = props.products.find((p) => p.slug === params.get('produk'))
  if (product) {
    out.product = product.slug
    const grade = params.get('grade')
    if (grade && props.grades.some((g) => g.id === grade)) out.grade = grade
    const size = params.get('ukuran')
    if (size && product.sizes?.includes(Number(size))) out.size = size
  }
  const topic = params.get('topik')
  if (topic && topic in props.topics) out.topic = topic
  return out
}

const inputCls =
  'h-12 w-full rounded-[var(--radius-btn)] border border-line-strong bg-white px-3.5 text-[15px] font-normal text-ink placeholder:text-muted focus:border-ink aria-[invalid=true]:border-accent-text'

function QuoteFormBody(props: QuoteFormProps & { params: URLSearchParams | null }) {
  const { locale, products, grades, topics, params } = props
  const q = ui.quote
  const id = useId()
  const [values, setValues] = useState<Values>(() => ({ ...empty, ...prefill(params, props) }))
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const refs = {
    name: useRef<HTMLInputElement>(null),
    product: useRef<HTMLSelectElement>(null),
    quantity: useRef<HTMLInputElement>(null),
  }

  // Query string berubah (misalnya klik CTA layanan di halaman yang sama): isi ulang.
  const paramKey = params?.toString() ?? ''
  useEffect(() => {
    if (!paramKey) return
    const next = prefill(new URLSearchParams(paramKey), props)
    setValues((v) => ({ ...v, ...next }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paramKey])

  const product = products.find((p) => p.slug === values.product)
  const gradeOptions = product?.grades?.length ? grades.filter((g) => product.grades!.includes(g.id)) : grades
  const sizeOptions = product?.sizes ?? []

  const set = (key: keyof Values, value: string) => {
    setValues((v) => {
      const next = { ...v, [key]: value }
      if (key === 'product') {
        const p = products.find((x) => x.slug === value)
        if (next.grade && p?.grades?.length && !p.grades.includes(next.grade)) next.grade = ''
        if (next.size && !p?.sizes?.includes(Number(next.size))) next.size = ''
      }
      return next
    })
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found: Partial<Record<Field, string>> = {}
    if (!values.name.trim()) found.name = t(q.errors.name, locale)
    if (!values.product) found.product = t(q.errors.product, locale)
    if (!values.quantity.trim()) found.quantity = t(q.errors.quantity, locale)
    setErrors(found)
    const first = (['name', 'product', 'quantity'] as Field[]).find((f) => found[f])
    if (first) {
      refs[first].current?.focus()
      return
    }
    const message = buildQuoteMessage(
      {
        name: values.name,
        topic: values.topic ? topics[values.topic] : undefined,
        product: product ? { name: product.name, sku: product.sku } : undefined,
        grade: grades.find((g) => g.id === values.grade)?.name,
        size: values.size || undefined,
        quantity: values.quantity,
        packaging: values.packaging,
        notes: values.notes,
      },
      locale,
    )
    window.open(waLink(message), '_blank', 'noopener')
  }

  const fieldError = (f: Field) =>
    errors[f] ? (
      <span id={`${id}-${f}-err`} className="text-[13px] font-medium text-accent-text">
        {errors[f]}
      </span>
    ) : null
  const errProps = (f: Field) => ({
    'aria-invalid': errors[f] ? true : undefined,
    'aria-describedby': errors[f] ? `${id}-${f}-err` : undefined,
  })
  const labelCls = 'flex flex-col gap-2 text-[13px] font-semibold'
  const req = <span className="font-normal text-muted"> ({t(q.required, locale)})</span>

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${id}-title`}
      className="grid min-w-0 grid-cols-1 gap-[18px] rounded-[var(--radius-card)] bg-white p-6 text-ink sm:grid-cols-2 sm:p-8"
    >
      <p id={`${id}-title`} className="col-span-full m-0 font-display text-[22px] font-semibold">
        {t(q.formTitle, locale)}
      </p>

      {values.topic && topics[values.topic] && (
        <div className="col-span-full flex items-center gap-2">
          <span className="inline-flex min-h-9 items-center gap-2 rounded-full bg-surface pr-1 pl-3.5 text-sm">
            <span className="font-mono text-xs text-muted uppercase">{t(q.topic, locale)}</span>
            <span className="font-medium">{topics[values.topic]}</span>
            <button
              type="button"
              onClick={() => set('topic', '')}
              aria-label={t(q.removeTopic, locale)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-body hover:bg-white hover:text-ink"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </span>
        </div>
      )}

      <label className={labelCls}>
        <span>
          {t(q.name, locale)}
          {req}
        </span>
        <input
          ref={refs.name}
          type="text"
          name="name"
          autoComplete="organization"
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
          className={inputCls}
          {...errProps('name')}
        />
        {fieldError('name')}
      </label>

      <label className={labelCls}>
        <span>
          {t(q.product, locale)}
          {req}
        </span>
        <select
          ref={refs.product}
          name="product"
          value={values.product}
          onChange={(e) => set('product', e.target.value)}
          className={inputCls}
          {...errProps('product')}
        >
          <option value="">{t(q.productPlaceholder, locale)}</option>
          {products.map((p) => (
            <option key={p.slug} value={p.slug}>
              {p.name} ({p.sku})
            </option>
          ))}
        </select>
        {fieldError('product')}
      </label>

      <label className={labelCls}>
        {t(q.grade, locale)}
        <select name="grade" value={values.grade} onChange={(e) => set('grade', e.target.value)} className={inputCls}>
          <option value="">{t(q.gradeUnknown, locale)}</option>
          {gradeOptions.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </label>

      {sizeOptions.length > 0 ? (
        <label className={labelCls}>
          {t(q.size, locale)}
          <select name="size" value={values.size} onChange={(e) => set('size', e.target.value)} className={inputCls}>
            <option value="">{t(q.sizeAny, locale)}</option>
            {sizeOptions.map((s) => (
              <option key={s} value={String(s)}>
                {s} mm
              </option>
            ))}
          </select>
        </label>
      ) : null}

      <label className={`${labelCls} ${sizeOptions.length > 0 ? 'col-span-full' : ''}`}>
        <span>
          {t(q.quantity, locale)}
          {req}
        </span>
        <input
          ref={refs.quantity}
          type="text"
          name="quantity"
          placeholder={t(q.quantityPlaceholder, locale)}
          value={values.quantity}
          onChange={(e) => set('quantity', e.target.value)}
          className={inputCls}
          {...errProps('quantity')}
        />
        {fieldError('quantity')}
      </label>

      <label className={`${labelCls} col-span-full`}>
        {t(q.packaging, locale)}
        <input
          type="text"
          name="packaging"
          placeholder={t(q.packagingPlaceholder, locale)}
          value={values.packaging}
          onChange={(e) => set('packaging', e.target.value)}
          className={inputCls}
        />
      </label>

      <label className={`${labelCls} col-span-full`}>
        {t(q.notes, locale)}
        <textarea
          name="notes"
          rows={3}
          value={values.notes}
          onChange={(e) => set('notes', e.target.value)}
          className={`${inputCls} h-auto resize-y py-3`}
        />
      </label>

      <button
        type="submit"
        className="col-span-full inline-flex h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-[var(--radius-btn)] bg-accent px-6 text-base font-semibold text-ink transition-colors hover:bg-accent-hover"
      >
        <WhatsAppIcon />
        {t(q.submit, locale)}
      </button>
      <p className="col-span-full m-0 text-center font-mono text-xs text-muted">{t(q.footnote, locale)}</p>
    </form>
  )
}

function QuoteFormWithParams(props: QuoteFormProps) {
  const params = useSearchParams()
  return <QuoteFormBody {...props} params={params as unknown as URLSearchParams} />
}

/** Formulir penawaran ke WhatsApp. Prefill dari ?produk=&grade=&ukuran=&topik=. */
export function QuoteForm(props: QuoteFormProps) {
  return (
    <Suspense fallback={<QuoteFormBody {...props} params={null} />}>
      <QuoteFormWithParams {...props} />
    </Suspense>
  )
}
