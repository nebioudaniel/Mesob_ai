'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'

/*
  Real brand mark: public/brand/logo.png (the logo you provided).
  Falls back to a plain text wordmark if the image fails to load — no logo is
  invented or imitated.
*/
export function Logo() {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <Link
      href="/"
      className="flex items-center gap-2"
      aria-label="Mesob AI home"
    >
      {!imgFailed ? (
        <Image
          src="/brand/logo.png"
          alt="Mesob AI"
          width={28}
          height={28}
          onError={() => setImgFailed(true)}
          aria-hidden={true}
          className="block"
        />
      ) : (
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M8 6 l2 10 M16 6 l-2 10 M24 6 l-2 10" />
          <path d="M6 26 h20" />
        </svg>
      )}
      <span className="font-bold text-xl tracking-tight">Mesob AI</span>
    </Link>
  )
}
