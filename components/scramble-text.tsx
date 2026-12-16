'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#'

/*
  Scrambles the text briefly, then resolves to the final label. Used on
  link/button hover. No animation library; a short interval drives it.
*/
export function ScrambleText({
  text,
  className = '',
}: {
  text: string
  className?: string
}) {
  const [display, setDisplay] = useState(text)
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined)
  const reduced = useRef(false)

  useEffect(() => {
    reduced.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    return () => clearInterval(timer.current)
  }, [])

  const scramble = useCallback(() => {
    if (reduced.current) return
    clearInterval(timer.current)

    let step = 0
    const total = 9
    timer.current = setInterval(() => {
      step += 1
      const revealed = Math.floor((step / total) * text.length)

      setDisplay(
        text
          .split('')
          .map((char, i) => {
            if (char === ' ') return ' '
            if (i < revealed) return char
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
          })
          .join('')
      )

      if (step >= total) {
        clearInterval(timer.current)
        setDisplay(text)
      }
    }, 38)
  }, [text])

  return (
    <span className={className} onMouseEnter={scramble} onFocus={scramble}>
      {display}
    </span>
  )
}
