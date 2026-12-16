const audiences = [
  'Schools with computer labs',
  'Labs without a GPU budget',
  'Small offices on one network',
  'Friends with a few PCs',
]

export function WhoSection() {
  return (
    <section className="section section--tight" id="who">
      <div className="container">
        <span className="section-label block mb-1">04</span>
        <h2 className="heading-2 mb-4">Who it is for</h2>
        <p className="lead mb-10">
          Anyone with more computers than memory. If you have a few machines on
          the same network, you already have the hardware.
        </p>
        <div className="grid md:grid-cols-4 gap-6">
          {audiences.map((a, i) => (
            <div key={i} className="card">
              <h3 className="text-lg font-bold">{a}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
