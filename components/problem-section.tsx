import type { CSSProperties } from 'react'

const problems = [
  {
    title: 'Good models need a lot of RAM',
    body:
      'Running a capable model locally means holding its weights in memory. A single PC often does not have enough.',
  },
  {
    title: 'Most people and schools do not have it',
    body:
      'Classrooms, labs and small offices are full of computers whose memory sits unused most of the time.',
  },
  {
    title: 'Cloud AI costs money, needs internet and sends data abroad',
    body:
      'Every prompt leaves the room, every month there is a bill, and offline use is not an option.',
  },
  {
    title: 'Many computers sit idle',
    body:
      'Laptops and desktops on the same network could pool their free RAM instead of letting it go to waste.',
  },
]

export function ProblemSection() {
  return (
    <section id="problem" className="section border-t border-border">
      <div className="shell">
        <header
          className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              01 / Context
            </span>
            <h2 className="display mt-5 text-[clamp(3rem,8vw,7rem)]">
              The problem
            </h2>
          </div>
          <p className="mono max-w-xs text-[0.78rem] leading-relaxed text-muted-foreground lg:text-right">
            AI should not require a data center or a credit card. The gap is
            memory, not interest.
          </p>
        </header>

        <div className="grid border-l border-t border-border md:grid-cols-2">
          {problems.map((problem, i) => (
            <article
              key={problem.title}
              className="group relative border-b border-r border-border p-7 transition-colors hover:bg-card/50 md:p-10"
              data-reveal
              style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
            >
              <span className="mono text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                No. {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-10 max-w-sm text-xl font-semibold leading-snug transition-colors duration-300 group-hover:text-accent md:mt-14">
                {problem.title}
              </h3>
              <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-muted-foreground">
                {problem.body}
              </p>

              <span
                className="pointer-events-none absolute right-0 top-0 h-10 w-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              >
                <span className="absolute right-0 top-0 h-px w-full bg-accent" />
                <span className="absolute right-0 top-0 h-full w-px bg-accent" />
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
