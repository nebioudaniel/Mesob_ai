import Image from 'next/image'

const columns = [
  {
    title: 'Product',
    links: [
      { label: 'How it works', href: '#how-it-works' },
      { label: 'Status', href: '#status' },
      { label: 'Waitlist', href: '#waitlist' },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Privacy', href: '/privacy' },
      { label: 'Source', href: 'https://github.com/nebioudaniel/Mesob_ai' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="shell py-16 md:py-20">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/brand/logo.png"
                alt="Mesob AI"
                width={30}
                height={30}
                className="block"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.25em]">
                Mesob AI
              </span>
            </div>
            <p className="mono mt-5 max-w-xs text-[0.7rem] leading-relaxed text-muted-foreground">
              Private, local AI on the computers you already own. A shared table
              for their memory.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 md:grid-cols-3 md:gap-16 lg:gap-24">
            {columns.map((column) => (
              <div key={column.title}>
                <h4 className="mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                  {column.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground/80 transition-colors hover:text-accent"
                        {...(link.href.startsWith('http')
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h4 className="mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                Year
              </h4>
              <ul className="mt-4 space-y-2.5">
                <li className="mono text-[0.72rem] uppercase tracking-[0.16em] text-foreground/80">
                  2026
                </li>
                <li className="mono text-[0.72rem] uppercase tracking-[0.16em] text-muted-foreground">
                  In development
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-6 md:flex-row md:items-center md:justify-between">
          <p className="mono text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
            © 2026 Mesob AI
          </p>
          <p className="mono text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
            Early access, in development — no tracking cookies, no analytics.
          </p>
        </div>
      </div>
    </footer>
  )
}
