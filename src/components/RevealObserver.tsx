'use client'

import { useEffect } from 'react'

/**
 * Menandai elemen [data-reveal] dengan data-shown saat masuk viewport (sekali saja).
 * Kondisi tersembunyi dan transisinya ada di globals.css.
 */
export function RevealObserver() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-shown])')
    const show = (el: Element) => el.setAttribute('data-shown', '')

    if (!('IntersectionObserver' in window)) {
      elements.forEach(show)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          show(entry.target)
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return null
}
