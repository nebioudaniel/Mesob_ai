export function ProblemSection() {
  const problems = [
    {
      title: 'Good models need a lot of RAM',
      body:
        'Running a capable model locally means holding its weights in memory. A single PC often does not have enough.',
    },
    {
      title: 'Most people and schools do not have it',
      body:
        'Classrooms, labs and small offices are full of computers whose memory sits unused most of the time.',
    },
    {
      title: 'Cloud AI costs money, needs internet and sends data abroad',
      body:
        'Every prompt leaves the room, every month there is a bill, and offline use is not an option.',
    },
    {
      title: 'Many computers sit idle',
      body:
        'Laptops and desktops on the same network could pool their free RAM instead of letting it go to waste.',
    },
  ]

  return (
    <section className="section" id="problem">
      <div className="container">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <div className="lg:w-1/3 shrink-0">
            <h2 className="heading-2">The problem</h2>
            <p className="lead">
              AI should not require a data center or a credit card. The gap is
              memory, not interest.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {problems.map((p, i) => (
              <div
                key={i}
                className="card"
              >
                <span className="text-muted-foreground text-sm font-mono">
                  0{i + 1}
                </span>
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
