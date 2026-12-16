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
    <section id="waitlist" className="section section--tight">
      <div className="container">
        <div className="lg:grid lg:grid-cols-2 lg:gap-14 items-start">
          <div className="lg:w-1/2">
            <span className="section-label block mb-1">06</span>
            <h2 className="heading-2 mb-4">Join the waitlist</h2>
            <p className="lead mb-8">
              Early access is starting small. We will email you when you can
              install the agent. No spam, and you can unsubscribe anytime.
            </p>
          </div>
          <div className="lg:w-1/2">
            <form
              onSubmit={handleSubmit}
              className="space-y-6"
              noValidate
            >
              {status === 'error' && error && (
                <div
                  role="alert"
                  className="rounded-md border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
                >
                  {error}
                </div>
              )}
              {status === 'success' && (
                <div
                  className="rounded-md border border-accent/30 bg-accent/5 p-4 text-sm text-accent-foreground"
                >
                  Thank you — you are on the waitlist. We will be in touch.
                </div>
              )}
              {(status === 'idle' || status === 'submitting') && (
                <>
                  <div className="space-y-1">
                    <label htmlFor="email" className="label">
                      Email address <span className="text-accent">*</span>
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
                  <div className="space-y-1">
                    <label htmlFor="purpose" className="label">
                      What would you use it for?
                    </label>
                    <textarea
                      id="purpose"
                      name="purpose"
                      rows={3}
                      className="input"
                      placeholder="e.g. running a local model in our school lab"
                      disabled={status === 'submitting'}
                    ></textarea>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="consent" className="flex items-start gap-3 cursor-pointer select-none">
                      <input
                        id="consent"
                        name="consent"
                        type="checkbox"
                        required
                        className="rounded border-white/20 bg-card text-accent focus:ring-accent"
                        disabled={status === 'submitting'}
                      />
                      <span className="text-base leading-relaxed">
                        I agree to be contacted about Mesob AI. No spam,
                        unsubscribe anytime.
                      </span>
                    </label>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-accent w-full disabled:opacity-60 disabled:cursor-not-allowed"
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
