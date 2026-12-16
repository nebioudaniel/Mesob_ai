'use client'

import { useCallback, useEffect, useState } from 'react'

/*
  Theme toggle: switches between 'light' and 'dark' by adding a class to
  <html> and persisting the choice in localStorage. No external library.
*/
export function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const root = document.documentElement
    const saved = localStorage.getItem('mesob-theme') as
      | 'light'
      | 'dark'
      | null

    if (saved === 'light' || saved === 'dark') {
      setTheme(saved)
      root.classList.remove('light', 'dark')
      root.classList.add(saved)
    } else if (
      !saved &&
      window.matchMedia('(prefers-color-scheme: light)').matches
    ) {
      setTheme('light')
      root.classList.remove('dark')
      root.classList.add('light')
    }
  }, [])

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement
    root.classList.remove('light', 'dark')
    root.classList.add(next)
    localStorage.setItem('mesob-theme', next)
    setTheme(next)
  }, [theme])

  if (!mounted) return null

  return (
    <button
      onClick={toggle}
      className="btn-ghost"
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
    >
      {theme === 'dark' ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
      )}
    </button>
  )
}
