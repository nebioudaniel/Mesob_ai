export default function PrivacyPage() {
  return (
    <main className="container section max-w-2xl">
      <h1 className="heading-2 mb-6">Privacy</h1>
      <p className="lead mb-6">
        Mesob AI is built to run on your own hardware, on your network. These
        are the choices behind it:
      </p>
      <ul className="list-disc pl-6 space-y-3 text-muted-foreground mb-6">
        <li>
          Your prompts and model data stay on your network by default. Nothing
          is sent to a cloud AI provider unless you explicitly configure it.
        </li>
        <li>
          No analytics and no tracking cookies on this site.
        </li>
        <li>
          Waitlist emails are only used to contact you about Mesob AI. You can
          unsubscribe anytime.
        </li>
      </ul>
      <p className="text-sm text-muted-foreground">
        Early access, in development. This page may change as the project
        develops.
      </p>
    </main>
  )
}
