import Link from 'next/link'

/* Placeholder wordmark. public/brand/logo.svg is intended for the real mark;
   until it is added, this plain text stands in. No logo is invented or imitated. */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-1.5" aria-label="Mesob AI">
      <svg
        width="24"
        height="24"
        viewBox="0 0 32 32"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M8 6 l2 10 M16 6 l-2 10 M24 6 l-2 10" />
        <path d="M6 26 h20" />
      </svg>
      <span className="font-bold text-lg tracking-tighter">Mesob</span>
    </Link>
  )
}
