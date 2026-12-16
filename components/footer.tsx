export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-card pt-12 pb-24">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <svg
              width="20"
              height="20"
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
            <span className="font-bold">Mesob AI</span>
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
            Early access, in development. The logo above is a placeholder
            wordmark — add public/brand/logo.svg to replace it. No tracking
            cookies, no analytics.
          </p>
        </div>
      </div>
    </footer>
  )
}
