const faqs = [
  {
    q: 'Will it be fast?',
    a:
      'Pooling adds RAM capacity, not raw speed. A model still runs at the speed the network and the slowest machine in the pool allow — a wired network helps a lot. We have not published measurements yet, and we will share real numbers when we have them.',
  },
  {
    q: 'Is my data private?',
    a:
      'It stays on your network by default. No prompt is sent to a cloud provider unless you explicitly configure it to be.',
  },
  {
    q: 'What do I need?',
    a:
      'A few computers on the same network. Agents run on Windows, macOS and Linux, and there is a Docker install option.',
  },
  {
    q: 'Is it free?',
    a:
      'Pricing is not decided yet. The software runs on your own hardware; we will say how any hosted parts are priced before anyone pays.',
  },
]

export function FAQ() {
  return (
    <section id="faq" className="section border-t border-border">
      <div className="shell">
        <header
          className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              05 / Questions
            </span>
            <h2 className="display mt-5 text-[clamp(3rem,8vw,7rem)]">FAQ</h2>
          </div>
          <p className="mono max-w-xs text-[0.78rem] leading-relaxed text-muted-foreground md:text-right">
            Straight answers. Nothing measured yet is promised.
          </p>
        </header>

        <div className="border-t border-border" data-reveal>
          {faqs.map(({ q, a }, i) => (
            <details key={q} className="faq-item group border-b border-border">
              <summary className="flex cursor-pointer select-none items-center justify-between gap-6 py-6">
                <span className="flex items-baseline gap-5 md:gap-8">
                  <span className="mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-lg font-medium leading-snug transition-colors duration-300 group-hover:text-accent md:text-2xl">
                    {q}
                  </span>
                </span>
                <span
                  className="faq-mark shrink-0 font-mono text-xl font-light text-muted-foreground"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mono max-w-2xl pb-8 pl-0 text-[0.8rem] leading-relaxed text-muted-foreground md:pl-16">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
