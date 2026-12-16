/*
  Live-looking status strip. Every item is drawn from the "Works today
  (tested)" list, so nothing here overstates what the software does.
*/
const items = ['machines join', 'live CPU/RAM dashboard', 'scheduler', 'streaming chat']

export function StatusStrip() {
  return (
    <div className="border-y border-white/5 bg-background">
      <div className="container px-3 py-2 flex flex-wrap items-center justify-between gap-4 text-xs md:justify-start">
        <span className="font-semibold text-foreground uppercase tracking-wider">
          pool status
        </span>
        <div className="flex flex-wrap gap-4 md:gap-8 items-center">
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <span className="dot dot--live" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
