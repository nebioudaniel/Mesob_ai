import type { CSSProperties } from 'react'
import { HighlightText } from '@/components/highlight-text'

const audiences = [
  {
    lead: 'Schools with',
    highlight: 'computer labs',
    note: 'Classrooms full of idle memory.',
  },
  {
    lead: 'Labs without a',
    highlight: 'GPU budget',
    note: 'Research on hardware you already have.',
  },
  {
    lead: 'Small offices on',
    highlight: 'one network',
    note: 'A local pool instead of a monthly bill.',
  },
  {
    lead: 'Friends with',
    highlight: 'a few PCs',
    note: 'Share one model across your machines.',
  },
]

export function WhoSection() {
  return (
    <section id="who" className="section border-t border-border">
      <div className="shell">
        <header
          className="mb-16 flex flex-col gap-8 md:mb-24 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              04 / Audience
            </span>
            <h2 className="display mt-5 text-[clamp(3rem,8vw,7rem)]">
              Who it is for
            </h2>
          </div>
          <p className="mono max-w-xs text-[0.78rem] leading-relaxed text-muted-foreground lg:text-right">
            Anyone with more computers than memory. If you have a few machines
            on the same network, you already have the hardware.
          </p>
        </header>

        <div className="space-y-16 md:space-y-24">
          {audiences.map((item, i) => {
            const alignRight = i % 2 === 1
            return (
              <article
                key={item.highlight}
                className={`flex flex-col ${
                  alignRight ? 'items-end text-right' : 'items-start text-left'
                }`}
                data-reveal
                style={{ '--reveal-delay': `${i * 60}ms` } as CSSProperties}
              >
                <span className="mono mb-4 text-[9px] uppercase tracking-[0.3em] text-muted-foreground">
                  {String(i + 1).padStart(2, '0')} / Audience
                </span>
                <h3 className="display w-full max-w-5xl text-[clamp(2.4rem,7vw,6.5rem)] leading-[0.92]">
                  {item.lead}{' '}
                  <HighlightText>{item.highlight}</HighlightText>
                </h3>
                <p className="mono mt-5 max-w-sm text-[0.75rem] leading-relaxed text-muted-foreground">
                  {item.note}
                </p>
                <div className="mt-8 h-px w-24 bg-border md:w-48" />
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
