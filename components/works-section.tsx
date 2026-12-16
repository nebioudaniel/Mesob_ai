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
    <section className="section section--tight border-t border-white/5" id="status">
      <div className="container">
        <span className="section-label block mb-1">03</span>
        <h2 className="heading-2 mb-8">Works today vs. in research</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">Works today (tested)</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {worksToday.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className="dot dot--live" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.75rem] text-muted-foreground uppercase tracking-widest">
              Early access, in development.
            </p>
          </div>
          <div className="card">
            <h3 className="text-lg font-semibold mb-4">In research</h3>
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
