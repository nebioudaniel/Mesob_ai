'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export interface SplitFlapProps {
  words: string[]
  className?: string
  intervalMs?: number
}

/*
  Split-flap (Solari board) headline, built with plain CSS 3D flips — no
  animation library. Each character slot has a front face (current char) and a
  back face (next char). On change the front rotates away and the back rotates
  into view, staggered per character. Honors prefers-reduced-motion: flips are
  disabled and words switch instantly.
*/
export function SplitFlap({ words, className, intervalMs = 4000 }: SplitFlapProps) {
  const [current, setCurrent] = useState(words[0] ?? '')
  const [next, setNext] = useState<string | null>(null)
  const [flipping, setFlipping] = useState(false)
  const indexRef = useRef(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined)
  const wordsRef = useRef(words)

  /* Keep the ref in sync so flip always reads the latest words. */
  wordsRef.current = words

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const flip = useCallback(() => {
    if (flipping || wordsRef.current.length < 2) return
    indexRef.current = (indexRef.current + 1) % wordsRef.current.length
    const upcoming = wordsRef.current[indexRef.current]
    setNext(upcoming)
    setFlipping(true)
  }, [flipping])

  useEffect(() => {
    if (reducedMotion || words.length < 2) return
    intervalRef.current = setInterval(flip, intervalMs)
    return () => clearInterval(intervalRef.current)
  }, [words.length, intervalMs, reducedMotion, flip])

  useEffect(() => {
    if (!flipping || !next) return
    const handle = setTimeout(() => {
      setCurrent(next)
      setNext(null)
      setFlipping(false)
    }, 220)
    return () => clearTimeout(handle)
  }, [flipping, next])

  const slots = Math.max(current.length, next ? next.length : 0, 1)

  return (
    <div className={`flex items-center gap-3 ${className ?? ''}`} aria-label={current}>
      {[...Array(slots)].map((_, i) => {
        const cur = current[i] ?? ''
        const nxt = next ? (next[i] ?? '') : ''
        const showFlap = flipping && Boolean(next)
        return (
          <div
            key={i}
            className={`flap-slot ${showFlap ? 'flap-slot--flipping' : ''}`}
            style={{ minWidth: '0.75em' }}
          >
            <div className="flap-char flap-char--front" aria-hidden={true}>
              {cur || '\u00A0'}
            </div>
            <div className="flap-char flap-char--back" aria-hidden={true}>
              {nxt || '\u00A0'}
            </div>
          </div>
        )
      })}
    </div>
  )
}
