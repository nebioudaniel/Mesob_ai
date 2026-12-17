'use client'

import { useCallback, useState } from 'react'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')
    setError(null)

    const form = e.currentTarget
    const formData = new FormData(form)

    const payload = {
      email: (formData.get('email') ?? '').toString(),
      purpose: (formData.get('purpose') ?? '').toString(),
      consent: formData.get('consent') === 'on',
    }

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const body = (await res.json().catch(() => ({}))) as {
        message?: string
        error?: string
      }

      if (res.ok) {
        setStatus('success')
        form.reset()
        return
      }

      setStatus('error')
      setError(
        body.error ||
          body.message ||
          `Request failed (${res.status}). Please try again.`
      )
    } catch {
      setStatus('error')
      setError('Could not reach the server. Please try again.')
    }
  }, [])

  return (
    <section id="waitlist" className="section border-t border-border">
      <div className="shell">
        <header
          className="mb-14 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
          data-reveal
        >
          <div>
            <span className="eyebrow">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              06 / Access
            </span>
            <h2 className="display mt-5 text-[clamp(3rem,8vw,7rem)]">
              Join the waitlist
            </h2>
          </div>
          <p className="mono max-w-xs text-[0.78rem] leading-relaxed text-muted-foreground lg:text-right">
            Early access is starting small. We will email you when the agent is
            ready to install.
          </p>
        </header>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5" data-reveal>
            <p className="display text-[clamp(2rem,4.2vw,3.5rem)] leading-[0.95]">
              Local first.
              <br />
              <span className="text-muted-foreground/60">No cloud required.</span>
            </p>
            <ul className="mono mt-8 space-y-3 text-[0.72rem] uppercase tracking-[0.18em] text-muted-foreground">
              <li className="flex items-center gap-3">
                <span className="dot" aria-hidden="true" />
                No spam
              </li>
              <li className="flex items-center gap-3">
                <span className="dot" aria-hidden="true" />
                Unsubscribe anytime
              </li>
              <li className="flex items-center gap-3">
                <span className="dot" aria-hidden="true" />
                No tracking cookies
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7" data-reveal>
            <form
              onSubmit={handleSubmit}
              className="space-y-6 border border-border p-6 md:p-9"
              noValidate
            >
              {status === 'error' && error && (
                <div
                  role="alert"
                  className="border border-destructive/50 bg-destructive/5 p-4 font-mono text-[0.75rem] leading-relaxed text-destructive"
                >
                  {error}
                </div>
              )}
              {status === 'success' && (
                <div className="border border-accent/50 bg-accent/5 p-4 font-mono text-[0.75rem] leading-relaxed text-accent">
                  Thank you — you are on the waitlist. We will be in touch.
                </div>
              )}

              {(status === 'idle' || status === 'submitting') && (
                <>
                  <div>
                    <label htmlFor="email" className="label">
                      Email address{' '}
                      <span className="text-accent" aria-hidden="true">
                        *
                      </span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      className="input"
                      placeholder="you@example.com"
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <div>
                    <label htmlFor="purpose" className="label">
                      What would you use it for?{' '}
                      <span className="normal-case tracking-normal text-muted-foreground/70">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="purpose"
                      name="purpose"
                      rows={3}
                      className="input resize-none"
                      placeholder="e.g. running a local model in our school lab"
                      disabled={status === 'submitting'}
                    ></textarea>
                  </div>

                  <div>
                    <label
                      htmlFor="consent"
                      className="flex cursor-pointer select-none items-start gap-3"
                    >
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        required
                        className="mt-1 h-4 w-4 shrink-0 rounded-none border border-input accent-accent"
                        disabled={status === 'submitting'}
                      />
                      <span className="text-[0.82rem] leading-relaxed text-muted-foreground">
                        I agree to be contacted about Mesob AI. No spam,
                        unsubscribe anytime.
                      </span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-accent w-full disabled:cursor-not-allowed disabled:opacity-60"
                    disabled={status === 'submitting'}
                  >
                    {status === 'submitting' ? 'Submitting…' : 'Join the waitlist'}
                  </button>
                </>
              )}

              {/* Honeypot field: left empty by humans, filled by bots. */}
              <div style={{ display: 'none' }}>
                <label htmlFor="website" className="sr-only">
                  Leave this field empty
                </label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
