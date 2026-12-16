'use client'

import { ScrambleText } from '@/components/scramble-text'
import { SplitFlap } from '@/components/split-flap'

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between overflow-hidden md:min-h-screen"
    >
      {/* Vertical edge label */}
      <div
        className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 md:block"
        aria-hidden="true"
      >
        <span
          className="block whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.35em] text-muted-foreground"
          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
        >
          Private compute / 001
        </span>
      </div>

      <div className="shell flex flex-1 flex-col justify-center pb-10 pt-20 md:pt-16">
        <div className="mb-7 flex items-center gap-3">
          <span className="dot dot--live" aria-hidden="true" />
          <span className="font-mono text-[9px] uppercase tracking-[0.32em] text-muted-foreground md:text-[10px]">
            Early access — in development
          </span>
        </div>

        <h1 className="max-w-full">
          <SplitFlap
            text="MESOB"
            className="text-[clamp(4.6rem,17.5vw,14rem)] leading-none"
          />
          <span className="display mt-5 block max-w-5xl text-[clamp(1.35rem,3.4vw,2.9rem)] leading-[1.02] text-muted-foreground/80">
            AI on the computers you already own.
          </span>
        </h1>

        <p className="mono mt-9 max-w-md text-[0.82rem] leading-relaxed text-muted-foreground">
          No cloud, no subscription. Pooling several PCs so they can run one
          model together is the goal. Early access is starting small.
        </p>

        <div className="mt-11 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <a href="#waitlist" className="btn btn-accent group">
            <ScrambleText text="JOIN THE WAITLIST" />
            <svg
              width="12"
              height="12"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:rotate-45"
            >
              <path d="M2 10 L10 2 M4 2 H10 V8" />
            </svg>
          </a>
          <a
            href="#how-it-works"
            className="mono inline-flex items-center justify-center border border-transparent px-2 py-3 text-[0.68rem] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
          >
            <ScrambleText text="HOW IT WORKS" />
          </a>
        </div>
      </div>

      <div className="shell flex items-end justify-between gap-6 pb-7">
        <div
          className="hidden items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-muted-foreground sm:flex"
          aria-hidden="true"
        >
          <span className="h-px w-10 bg-muted-foreground/50" />
          Scroll
        </div>
        <span className="tag">v.01 / early access</span>
      </div>
    </section>
  )
}
