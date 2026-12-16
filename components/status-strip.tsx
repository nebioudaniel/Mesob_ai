'use client'

const items = [
  'machines join',
  'live CPU/RAM dashboard',
  'scheduler',
  'streaming chat',
  'failure handling',
  'docker install',
  'windows / macOS / linux agents',
]

/*
  Thin marquee strip. Every item is drawn from the "Works today (tested)"
  list, so nothing here overstates what the software does.
*/
export function StatusStrip() {
  const row = (
    <>
      {items.map((item, i) => (
        <span
          key={i}
          className="inline-flex items-center gap-2.5 whitespace-nowrap px-6 font-mono text-[9px] uppercase tracking-[0.28em] text-muted-foreground"
        >
          <span className="dot" aria-hidden="true" />
          {item}
        </span>
      ))}
    </>
  )

  return (
    <div className="relative overflow-hidden border-y border-border bg-background/60">
      <div className="flex items-center">
        <span className="z-10 hidden shrink-0 border-r border-border bg-background px-5 py-3 font-mono text-[9px] uppercase tracking-[0.3em] text-accent sm:block">
          Pool status
        </span>
        <div className="marquee-track py-3" aria-hidden="true">
          {row}
          {row}
        </div>
        <span className="sr-only">
          Working today: {items.join(', ')}. Early access, in development.
        </span>
      </div>
    </div>
  )
}
