'use client'

import Image from 'next/image'
import { useState } from 'react'

interface GalleryImage {
  src: string
  alt: string
}

interface ProductGalleryProps {
  images: GalleryImage[]
  sku: string
  /** Template label tombol thumbnail, `{alt}` diganti alt foto. */
  thumbLabel: string
}

/** Foto utama dan thumbnail. Klik thumbnail mengganti foto utama. */
export function ProductGallery({ images, sku, thumbLabel }: ProductGalleryProps) {
  const [active, setActive] = useState(0)
  const main = images[active] ?? images[0]

  return (
    <div className="min-w-0">
      <div className="relative flex aspect-square max-h-[520px] w-full items-center justify-center overflow-hidden rounded-[var(--radius-card)] bg-media lg:aspect-auto lg:h-[520px]">
        <Image
          key={main.src}
          src={main.src}
          alt={main.alt}
          width={1040}
          height={1040}
          priority={active === 0}
          fetchPriority={active === 0 ? 'high' : 'auto'}
          sizes="(min-width: 1024px) 520px, 100vw"
          className="h-full max-h-[520px] w-auto object-cover"
        />
        <span className="absolute top-5 left-5 rounded-full border border-line-strong bg-white px-3 py-1.5 font-mono text-xs text-body">
          {sku}
        </span>
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={thumbLabel.replace('{alt}', img.alt)}
              className={`cursor-pointer overflow-hidden rounded-[var(--radius-card)] border-2 p-0 transition-colors ${
                i === active ? 'border-ink' : 'border-transparent hover:border-line-strong'
              }`}
            >
              <Image
                src={img.src}
                alt=""
                width={300}
                height={300}
                sizes="(min-width: 1024px) 130px, 25vw"
                className="block aspect-square h-auto w-full object-cover lg:aspect-auto lg:h-[120px]"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
