import Link from 'next/link'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/90 backdrop-blur-md">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2" aria-label="Mesob AI home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#how-it-works" className="text-muted-foreground hover:text-accent transition-colors">
            How it works
          </Link>
          <Link href="#waitlist" className="text-muted-foreground hover:text-accent transition-colors">
            Waitlist
          </Link>
          <Link href="/privacy" className="text-muted-foreground hover:text-accent transition-colors">
            Privacy
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a href="#waitlist" className="btn btn-outline hidden sm:block">
            Join the waitlist
          </a>
        </div>
      </div>
    </header>
  )
}
