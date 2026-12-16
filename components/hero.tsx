'use client'

import Link from 'next/link'
import { SplitFlap } from '@/components/split-flap'

export function Hero() {
  return (
    <section className="relative section section--tight" id="hero">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <div className="lg:pr-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="dot dot--live" aria-hidden="true" />
              <span className="text-xs font-semibold text-muted-foreground tracking-widest uppercase">
                Early access, in development
              </span>
            </div>
            <h1 className="mb-6 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.95]">
              <SplitFlap
                words={['private', 'local', 'pooled']}
                className="mb-2 block"
                intervalMs={4500}
              />
            </h1>
            <p className="lead mb-8">
              A private AI that runs on the computers you already own — no
              cloud, no subscription. Pooling several PCs so they can run one
              model together is the goal.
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
          <div className="hidden lg:block">
            <div className="relative h-[420px] w-full flex items-end justify-center">
              <svg
                className="w-full h-full text-muted-foreground opacity-30"
                viewBox="0 0 700 420"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <ellipse cx="350" cy="320" rx="300" ry="80" />
                <path d="M90 230 L270 370" />
                <path d="M430 230 L320 370" />
                <path d="M210 160 L210 290" />
                <path d="M490 170 L490 290" />
                <rect x="180" y="150" width="60" height="140" rx="4" />
                <rect x="460" y="160" width="60" height="130" rx="4" />
                <rect x="330" y="120" width="40" height="240" rx="3" />
              </svg>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[0.65rem] text-muted-foreground tracking-widest uppercase mb-6">
                shared table
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
