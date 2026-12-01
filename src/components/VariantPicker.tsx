'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useId } from 'react'

interface VariantPickerProps {
  grades: { id: string; name: string }[]
  sizes: number[]
  gradeLabel: string
  sizeLabel: string
}

const pill =
  'inline-flex h-11 cursor-pointer items-center justify-center rounded-[var(--radius-btn)] border px-4 text-sm font-medium transition-colors ' +
  'border-line-strong bg-white text-ink hover:border-ink ' +
  'peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white ' +
  'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-text'

/** Tulis pilihan ke query string tanpa navigasi (useSearchParams ikut terbarui). */
function writeParam(key: string, value: string) {
  const url = new URL(window.location.href)
  url.searchParams.set(key, value)
  window.history.replaceState(null, '', url)
}

function Picker({ grades, sizes, gradeLabel, sizeLabel, params }: VariantPickerProps & { params: URLSearchParams | null }) {
  const id = useId()
  const grade = params?.get('grade') ?? ''
  const size = params?.get('ukuran') ?? ''

  return (
    <div>
      {grades.length > 0 && (
        <fieldset className="m-0 mt-7 border-0 p-0">
          <legend className="mb-2.5 p-0 text-sm font-semibold">{gradeLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {grades.map((g) => (
              <label key={g.id}>
                <input
                  type="radio"
                  name={`${id}-grade`}
                  value={g.id}
                  checked={grade === g.id}
                  onChange={() => writeParam('grade', g.id)}
                  className="peer sr-only"
                />
                <span className={pill}>{g.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
      {sizes.length > 0 && (
        <fieldset className="m-0 mt-5 border-0 p-0">
          <legend className="mb-2.5 p-0 text-sm font-semibold">{sizeLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <label key={s}>
                <input
                  type="radio"
                  name={`${id}-size`}
                  value={s}
                  checked={size === String(s)}
                  onChange={() => writeParam('ukuran', String(s))}
                  className="peer sr-only"
                />
                <span className={`${pill} min-w-14 font-mono`}>{s}</span>
              </label>
            ))}
          </div>
        </fieldset>
      )}
    </div>
  )
}

function PickerWithParams(props: VariantPickerProps) {
  const params = useSearchParams()
  return <Picker {...props} params={params as unknown as URLSearchParams} />
}

/** Pill grade dan ukuran sebagai radio group. Pilihan disimpan di ?grade= dan ?ukuran=. */
export function VariantPicker(props: VariantPickerProps) {
  if (props.grades.length === 0 && props.sizes.length === 0) return null
  return (
    <Suspense fallback={<Picker {...props} params={null} />}>
      <PickerWithParams {...props} />
    </Suspense>
  )
}
