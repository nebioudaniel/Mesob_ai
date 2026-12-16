import Link from 'next/link'
import Image from 'next/image'
import { ThemeToggle } from '@/components/theme-toggle'

/*
  Compact top bar shown below md, where the fixed side rail is hidden.
*/
export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md md:hidden">
      <div className="shell flex h-14 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Mesob AI home">
          <Image
            src="/brand/logo.png"
            alt="Mesob AI"
            width={24}
            height={24}
            className="block"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em]">
            Mesob AI
          </span>
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <a
            href="#waitlist"
            className="border border-accent bg-accent px-3 py-2 font-mono text-[9px] uppercase tracking-[0.2em] text-accent-foreground"
          >
            Join
          </a>
        </div>
      </div>
    </header>
  )
}
