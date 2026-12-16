import type { CSSProperties } from 'react'

const worksToday = [
  {
    title: 'Machines join the pool',
    note: 'Agents appear on the local dashboard.',
    featured: true,
  },
  { title: 'Live CPU/RAM dashboard', note: 'Free memory per machine.' },
  { title: 'Scheduler', note: 'Chooses machines and queues work.' },
  { title: 'Streaming chat', note: 'Tokens appear in the browser.' },
  { title: 'Failure handling', note: 'A dropped machine does not stop the pool.' },
  { title: 'Docker install', note: 'One container per machine.' },
  {
    title: 'Windows, macOS & Linux',
    note: 'Native agents, plus Docker.',
  },
]

const inResearch = [
  'Pooling several PCs to run one larger model (llama.cpp RPC)',
  'Speculative decoding',
  'Local-language models',
]

export function WorksSection() {
  return (
    <section id="status" className="section border-t border-border">
      <div className="shell">
        <header
          className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              03 / Status
            </span>
            <h2 className="display mt-5 text-[clamp(3rem,8vw,7rem)]">
              Works today
            </h2>
          </div>
          <p className="mono max-w-xs text-[0.78rem] leading-relaxed text-muted-foreground md:text-right">
            Tested on real machines. Early access, in development.
          </p>
        </header>

        <div className="grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
          {worksToday.map((item, i) => (
            <article
              key={item.title}
              className={`group relative flex min-h-[9.5rem] flex-col justify-between bg-background p-5 transition-colors duration-300 hover:bg-card md:min-h-[11rem] md:p-6 ${
                item.featured ? 'col-span-2' : ''
              }`}
              data-reveal
              style={{ '--reveal-delay': `${i * 60}ms` } as CSSProperties}
            >
              <div className="flex items-start justify-between">
                <span className="mono text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="dot" aria-hidden="true" />
              </div>

              <div>
                <h3
                  className={`display leading-[0.95] transition-colors duration-300 group-hover:text-accent ${
                    item.featured
                      ? 'text-3xl md:text-5xl'
                      : 'text-2xl md:text-3xl'
                  }`}
                >
                  {item.title}
                </h3>
                <p className="mono mt-2 text-[0.68rem] leading-relaxed text-muted-foreground">
                  {item.note}
                </p>
              </div>

              <span
                className="pointer-events-none absolute right-0 top-0 h-8 w-8 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              >
                <span className="absolute right-0 top-0 h-px w-full bg-accent" />
                <span className="absolute right-0 top-0 h-full w-px bg-accent" />
              </span>
            </article>
          ))}

          <article
            className="col-span-2 flex flex-col justify-between gap-6 bg-background p-6 md:p-8 lg:col-span-4"
            data-reveal
          >
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="display text-2xl text-accent md:text-4xl">
                In research
              </h3>
              <span className="mono text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                Not promised
              </span>
            </div>
            <ul className="grid gap-3 md:grid-cols-3 md:gap-8">
              {inResearch.map((item, i) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-t border-border pt-3 md:border-t-0 md:border-l md:pl-5 md:pt-0"
                >
                  <span className="mono text-[10px] text-accent">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[0.82rem] leading-relaxed text-muted-foreground">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <p className="mono mt-5 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground">
          Early access, in development.
        </p>
      </div>
    </section>
  )
}
