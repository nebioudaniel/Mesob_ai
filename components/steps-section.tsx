import { MachinesDiagram } from '@/components/machines-diagram'

const steps = [
  {
    title: 'Install a small agent on each PC',
    body:
      'One installer per computer (Windows, macOS, Linux; Docker too). The agent reports only what you let it.',
  },
  {
    title: 'PCs join the pool with a token and report free RAM',
    body:
      'Each agent joins the local pool with a shared token and advertises how much RAM is free. Nothing leaves your network.',
  },
  {
    title: 'The coordinator picks the right machines',
    body:
      'A coordinator on your network chooses which machines can hold the model and schedules the work across them.',
  },
  {
    title: 'You chat in the browser and the answer streams back',
    body:
      'Open the local UI in your browser. Tokens stream back from the pool to your tab as they are generated.',
  },
]

export function StepsSection() {
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/3 shrink-0">
            <h2 className="heading-2">How it works</h2>
            <p className="lead mb-6">
              Pool several PCs so they can run one model together. No cloud
              account required.
            </p>
            <MachinesDiagram />
          </div>
          <div className="flex-1 space-y-5">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-card text-accent font-mono font-bold text-sm">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
