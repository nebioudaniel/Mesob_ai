'use client'

import Link from 'next/link'
import { SplitFlap } from '@/components/split-flap'

export function Hero() {
  return (
    <section className="relative section pt-20" id="hero">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="lg:pr-10">
            <div className="flex items-center gap-2 mb-3">
              <span className="dot dot--live" aria-hidden="true" />
              <span className="text-sm font-semibold text-muted-foreground tracking-wider uppercase">
                Early access, in development
              </span>
            </div>
            <h1 className="mb-6 text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
              <SplitFlap
                words={['private', 'local', 'pooled']}
                className="mb-2 block"
                intervalMs={4500}
              />
            </h1>
            <p className="lead mb-8">
              A private AI that runs on computers you already own — no cloud,
              no subscription. Pooling several PCs so they can run one model
              together is the goal.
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
            <div className="relative h-[360px] w-full flex items-end justify-center">
              <svg
                className="w-full h-full text-muted-foreground opacity-40"
                viewBox="0 0 700 360"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <ellipse cx="350" cy="270" rx="290" ry="75" />
                <path d="M90 200 L270 320" />
                <path d="M430 200 L320 320" />
                <path d="M210 140 L210 250" />
                <path d="M490 150 L490 250" />
                <rect x="180" y="130" width="60" height="120" rx="6" />
                <rect x="460" y="140" width="60" height="110" rx="6" />
                <rect x="330" y="100" width="40" height="220" rx="4" />
              </svg>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[0.8rem] text-muted-foreground tracking-widest uppercase mb-4">
                shared table
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
