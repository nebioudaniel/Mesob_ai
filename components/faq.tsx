const faqs = [
  {
    q: 'Will it be fast?',
    a:
      'Pooling adds RAM capacity, not raw speed. A model still runs at the speed the network and the slowest machine in the pool allow — a wired network helps a lot. We have not published measurements yet, and we will share real numbers when we have them.',
  },
  {
    q: 'Is my data private?',
    a:
      'It stays on your network by default. No prompt is sent to a cloud provider unless you explicitly configure it to be.',
  },
  {
    q: 'What do I need?',
    a:
      'A few computers on the same network. Agents run on Windows, macOS and Linux, and there is a Docker install option.',
  },
  {
    q: 'Is it free?',
    a:
      'Pricing is not decided yet. The software runs on your own hardware; we will say how any hosted parts are priced before anyone pays.',
  },
]

export function FAQ() {
  return (
    <section className="section section--tight border-t border-white/5" id="faq">
      <div className="container">
        <span className="section-label block mb-1">05</span>
        <h2 className="heading-2 mb-8">FAQ</h2>
        <div className="space-y-2">
          {faqs.map(({ q, a }, i) => (
            <details key={i} className="card">
              <summary className="list-none flex items-center justify-between cursor-pointer text-lg font-semibold select-none">
                {q}
                <span
                  className="text-muted-foreground/50 transition-transform"
                  style={{ transform: 'rotate(0deg)' }}
                >
                  ▾
                </span>
              </summary>
              <p className="text-base text-muted-foreground mt-4">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
