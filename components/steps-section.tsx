import type { CSSProperties } from 'react'
import { MachinesDiagram } from '@/components/machines-diagram'

const steps = [
  {
    title: 'Install a small agent on each PC',
    body:
      'One installer per computer (Windows, macOS, Linux; Docker too). The agent reports only what you let it.',
  },
  {
    title: 'PCs join the pool with a token and report free RAM',
    body:
      'Each agent joins the local pool with a shared token and advertises how much RAM is free. Nothing leaves your network.',
  },
  {
    title: 'The coordinator picks the right machines',
    body:
      'A coordinator on your network chooses which machines can hold the model and schedules the work across them.',
  },
  {
    title: 'You chat in the browser and the answer streams back',
    body:
      'Open the local UI in your browser. Tokens stream back from the pool to your tab as they are generated.',
  },
]

export function StepsSection() {
  return (
    <section id="how-it-works" className="section border-t border-border">
      <div className="shell">
        <header
          className="mb-14 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          data-reveal
        >
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              02 / Method
            </span>
            <h2 className="display mt-5 text-[clamp(3rem,8vw,7rem)]">
              How it works
            </h2>
          </div>
          <p className="mono max-w-xs text-[0.78rem] leading-relaxed text-muted-foreground md:text-right">
            Pool several PCs so they can run one model together. No cloud
            account required.
          </p>
        </header>

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <div className="border border-border p-6 md:p-8">
              <MachinesDiagram />
            </div>
            <p className="mono mt-5 text-[0.72rem] uppercase tracking-[0.22em] text-muted-foreground">
              Three machines, one shared table
            </p>
          </div>

          <div className="border-t border-border lg:col-span-7">
            {steps.map((step, i) => (
              <article
                key={step.title}
                className="group grid grid-cols-[3.25rem_1fr] gap-5 border-b border-border py-7 transition-colors md:grid-cols-[5rem_1fr] md:gap-8 md:py-9"
                data-reveal
                style={{ '--reveal-delay': `${i * 70}ms` } as CSSProperties}
              >
                <span className="display text-4xl leading-none text-muted-foreground transition-colors duration-300 group-hover:text-accent md:text-5xl">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="max-w-xl text-lg font-semibold leading-snug md:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-[0.9rem] leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
