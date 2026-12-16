'use client'

import { useEffect, useMemo, useState } from 'react'

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

export interface SplitFlapProps {
  text: string
  className?: string
  /** Milliseconds between each character flipping in. */
  stagger?: number
}

/*
  Split-flap (Solari board) headline built from plain CSS 3D flips.
  Characters flip in on mount and re-flip on hover. Honors
  prefers-reduced-motion: the target text is shown immediately.
*/
export function SplitFlap({ text, className = '', stagger = 45 }: SplitFlapProps) {
  const chars = useMemo(() => text.split(''), [text])
  const [run, setRun] = useState(0)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  return (
    <div
      className={`flap-board display ${className}`}
      role="img"
      aria-label={text}
      onMouseEnter={() => setRun((n) => n + 1)}
    >
      {chars.map((char, index) =>
        char === ' ' ? (
          <span key={index} className="flap-space" aria-hidden="true" />
        ) : (
          <FlapChar
            key={index}
            char={char}
            index={index}
            run={run}
            stagger={stagger}
            reduced={reduced}
          />
        )
      )}
    </div>
  )
}

function FlapChar({
  char,
  index,
  run,
  stagger,
  reduced,
}: {
  char: string
  index: number
  run: number
  stagger: number
  reduced: boolean
}) {
  const [shown, setShown] = useState(char)
  const [flipping, setFlipping] = useState(false)

  useEffect(() => {
    if (reduced) {
      setShown(char)
      setFlipping(false)
      return
    }

    let settleTimer: ReturnType<typeof setTimeout> | undefined
    setFlipping(true)

    const startTimer = setTimeout(() => {
      setShown(char)
      settleTimer = setTimeout(() => setFlipping(false), 200)
    }, index * stagger)

    return () => {
      clearTimeout(startTimer)
      if (settleTimer) clearTimeout(settleTimer)
    }
  }, [run, char, index, stagger, reduced])

  return (
    <span
      className={`flap-slot ${flipping ? 'is-flipping' : ''}`}
      aria-hidden="true"
    >
      <span className="flap-half flap-half--top">
        <span>{shown}</span>
      </span>
      <span className="flap-half flap-half--bottom">
        <span>{shown}</span>
      </span>
    </span>
  )
}
