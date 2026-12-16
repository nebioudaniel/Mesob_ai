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
    <section className="section section--tight" id="how-it-works">
      <div className="container">
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-4 shrink-0">
            <span className="section-label">02</span>
            <h2 className="heading-2">How it works</h2>
            <p className="lead mb-8">
              Pool several PCs so they can run one model together. No cloud
              account required.
            </p>
            <MachinesDiagram />
          </div>
          <div className="lg:col-span-8 space-y-7">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="flex shrink-0 items-center">
                  <div className="section-number">
                    0{i + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
