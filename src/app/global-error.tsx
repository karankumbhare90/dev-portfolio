'use client'

import './(frontend)/globals.css'
import Link from 'next/link'
import { RotateCcw } from 'lucide-react'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body className="bg-background text-ink antialiased">
        <section className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Error 500</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
            Something went wrong.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            An unexpected error occurred. Please try again.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30"
            >
              Back to Home
            </Link>
          </div>
        </section>
      </body>
    </html>
  )
}
