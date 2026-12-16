'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/*
  Wraps a word in an accent sweep that animates in when scrolled into view.
  CSS does the drawing; this only toggles the class.
*/
export function HighlightText({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.6 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <span ref={ref} className={`hl ${className}`}>
      {children}
    </span>
  )
}
