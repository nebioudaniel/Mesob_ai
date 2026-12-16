'use client'

import Link from 'next/link'
import { SplitFlap } from '@/components/split-flap'

export function Hero() {
  return (
    <section
      className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-center section--tight"
      id="hero"
    >
      <div className="container w-full">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-8">
              <span className="dot dot--live" aria-hidden="true" />
              <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
                Early access, in development
              </span>
            </div>
            <h1 className="font-extrabold tracking-tighter leading-[0.9] mb-8">
              <SplitFlap
                words={['private', 'local', 'pooled']}
                className="block text-[clamp(4.5rem,13vw,11rem)] mb-2"
                intervalMs={4500}
              />
              <span className="block text-[clamp(2rem,5.5vw,4.5rem)] text-muted-foreground tracking-tight">
                AI on the computers you already own.
              </span>
            </h1>
            <p className="text-[clamp(1.15rem,1.8vw,1.6rem)] text-muted-foreground max-w-2xl mb-10 leading-relaxed">
              No cloud, no subscription. Pooling several PCs so they can run
              one model together is the goal.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#waitlist" className="btn btn-accent w-full sm:w-auto">
                Join the waitlist
              </a>
              <Link href="#how-it-works" className="btn btn-outline w-full sm:w-auto">
                How it works
              </Link>
            </div>
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <div className="relative h-[520px] w-full flex items-end justify-center">
              <svg
                className="w-full h-full text-muted-foreground opacity-30"
                viewBox="0 0 700 520"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <ellipse cx="350" cy="400" rx="300" ry="90" />
                <path d="M90 290 L270 450" />
                <path d="M430 290 L320 450" />
                <path d="M210 200 L210 350" />
                <path d="M490 210 L490 350" />
                <rect x="180" y="190" width="60" height="160" rx="4" />
                <rect x="460" y="200" width="60" height="150" rx="4" />
                <rect x="330" y="150" width="40" height="280" rx="3" />
              </svg>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[0.65rem] text-muted-foreground tracking-widest uppercase mb-6">
                shared table
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container w-full mt-12 hidden md:flex items-center gap-3 text-[0.65rem] uppercase tracking-widest text-muted-foreground" aria-hidden="true">
        <span className="h-px w-10 bg-muted-foreground/40" />
        Scroll
      </div>
    </section>
  )
}
