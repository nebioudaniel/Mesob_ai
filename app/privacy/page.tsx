import Image from 'next/image'
import Link from 'next/link'
import { ThemeToggle } from '@/components/theme-toggle'

const points = [
  'Your prompts and model data stay on your network by default. Nothing is sent to a cloud AI provider unless you explicitly configure it.',
  'No analytics and no tracking cookies on this site.',
  'Waitlist emails are only used to contact you about Mesob AI. You can unsubscribe anytime.',
]

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-border">
        <div className="shell flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Mesob AI home">
            <Image
              src="/brand/logo.png"
              alt="Mesob AI"
              width={26}
              height={26}
              className="block"
            />
            <span className="mono text-[11px] uppercase tracking-[0.22em]">
              Mesob AI
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/"
              className="mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-accent"
            >
              Back to home
            </Link>
          </div>
        </div>
      </header>

      <div className="shell py-20 md:py-28">
        <span className="eyebrow">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          Legal / Privacy
        </span>
        <h1 className="display mt-5 text-[clamp(3rem,8vw,6rem)]">Privacy</h1>

        <div className="mt-12 max-w-2xl border-t border-border pt-9">
          <p className="lead">
            Mesob AI is built to run on your own hardware, on your network.
            These are the choices behind it:
          </p>

          <ul className="mt-9 space-y-5">
            {points.map((point, i) => (
              <li key={point} className="flex gap-4">
                <span className="mono shrink-0 pt-1 text-[10px] tracking-[0.2em] text-accent">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-[0.9rem] leading-relaxed text-muted-foreground">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          <p className="mono mt-12 border-t border-border pt-6 text-[0.65rem] uppercase leading-relaxed tracking-[0.24em] text-muted-foreground">
            Early access, in development. This page may change as the project
            develops.
          </p>
        </div>
      </div>
    </main>
  )
}
