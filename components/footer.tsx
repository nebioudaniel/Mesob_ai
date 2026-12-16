'use client'

import Image from 'next/image'

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-background pt-14 pb-24">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Image
              src="/brand/logo.png"
              alt="Mesob AI"
              width={20}
              height={20}
              className="block"
            />
            <span className="font-bold tracking-tight">Mesob AI</span>
          </div>
          <nav className="flex gap-4 md:gap-6">
            <a href="#how-it-works" className="hover:text-foreground transition-colors">
              How it works
            </a>
            <a href="#waitlist" className="hover:text-foreground transition-colors">
              Waitlist
            </a>
            <a href="/privacy" className="hover:text-foreground transition-colors">
              Privacy
            </a>
          </nav>
          <p className="leading-relaxed">
            Early access, in development. No tracking cookies, no analytics.
          </p>
        </div>
      </div>
    </footer>
  )
}
