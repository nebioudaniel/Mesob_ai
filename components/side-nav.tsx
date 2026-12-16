'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'

const items = [
  { id: 'hero', label: 'Index' },
  { id: 'problem', label: 'Problem' },
  { id: 'how-it-works', label: 'Method' },
  { id: 'status', label: 'Status' },
  { id: 'who', label: 'Audience' },
  { id: 'faq', label: 'FAQ' },
  { id: 'waitlist', label: 'Join' },
]

/*
  Fixed editorial rail: section dots with hover labels, brand at the top,
  theme switch at the bottom. Hidden below md where the top bar takes over.
*/
export function SideNav() {
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.3 }
    )

    items.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav
      className="fixed left-0 top-0 z-40 hidden h-screen w-20 flex-col items-center justify-between border-r border-border bg-background/70 py-6 backdrop-blur-sm md:flex"
      aria-label="Sections"
    >
      <Link
        href="/"
        className="block"
        aria-label="Mesob AI home"
        title="Mesob AI"
      >
        <Image
          src="/brand/logo.png"
          alt="Mesob AI"
          width={30}
          height={30}
          className="block"
        />
      </Link>

      <div className="flex flex-col gap-7">
        {items.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => goTo(id)}
            className="group relative flex h-2 w-2 items-center justify-center"
            aria-label={`Go to ${label}`}
            aria-current={active === id ? 'true' : undefined}
          >
            <span
              className={`h-1.5 w-1.5 transition-all duration-300 ${
                active === id
                  ? 'scale-125 bg-accent'
                  : 'bg-muted-foreground/40 group-hover:bg-foreground/60'
              }`}
            />
            <span
              className={`pointer-events-none absolute left-5 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.25em] opacity-0 transition-all duration-200 group-hover:left-6 group-hover:opacity-100 ${
                active === id ? 'text-accent' : 'text-muted-foreground'
              }`}
            >
              {label}
            </span>
          </button>
        ))}
      </div>

      <div className="flex flex-col items-center gap-6">
        <ThemeToggle />
        <span
          className="font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground"
          style={{ writingMode: 'vertical-rl' }}
        >
          2026
        </span>
      </div>
    </nav>
  )
}
