'use client'

import { useCallback, useState } from 'react'

/*
  Follows the pointer inside the section it wraps. Pure CSS drives the glow;
  this component only tracks coordinates. Disappears under
  prefers-reduced-motion via globals.css.
*/
export function CursorSpotlight({
  children,
}: {
  children: React.ReactNode
}) {
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) =>
      setPos({ x: e.clientX, y: e.clientY }),
    []
  )

  return (
    <div
      className="spotlight-section"
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: -1000, y: -1000 })}
    >
      <div className="spotlight" style={{ left: pos.x, top: pos.y }} />
      {children}
    </div>
  )
}
