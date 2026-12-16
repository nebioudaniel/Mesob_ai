export function WorksSection() {
  const worksToday = [
    'Machines join the pool',
    'Live CPU/RAM dashboard',
    'Scheduler',
    'Streaming chat',
    'Failure handling',
    'Docker install',
    'Agents for Windows, macOS and Linux',
  ]

  const inResearch = [
    'Pooling several PCs to run one larger model (llama.cpp RPC)',
    'Speculative decoding',
    'Local-language models',
  ]

  return (
    <section className="section border-t border-white/5" id="status">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <h2 className="heading-2">Works today (tested)</h2>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {worksToday.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="dot dot--live" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.8rem] text-muted-foreground">
              Early access, in development.
            </p>
          </div>
          <div className="card">
            <h2 className="heading-2">In research</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Not promised. Things we are looking into:
            </p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {inResearch.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
