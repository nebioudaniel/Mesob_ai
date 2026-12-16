import Link from 'next/link'
import { Logo } from '@/components/logo'

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-background/80 backdrop-blur-md">
      <div className="container flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2" aria-label="Mesob AI home">
          <Logo />
          <span className="font-bold text-xl tracking-tight">Mesob AI</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="#how-it-works" className="text-muted-foreground hover:text-foreground transition-colors">
            How it works
          </Link>
          <Link href="#waitlist" className="text-muted-foreground hover:text-foreground transition-colors">
            Waitlist
          </Link>
          <Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors">
            Privacy
          </Link>
        </nav>
        <a href="#waitlist" className="btn btn-outline hidden sm:block">
          Join the waitlist
        </a>
      </div>
    </header>
  )
}
