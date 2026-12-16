import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Heading, Text } from '@/components/ui/Typography'

export default function NotFound() {
  return (
    <section className="mx-auto flex h-screen max-w-2xl items-center justify-center px-4 py-16">
      <div className="w-full rounded-2xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
        <div className="mx-auto mb-6 flex justify-center">
          <svg
            width="160"
            height="110"
            viewBox="0 0 160 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="16" y="14" width="128" height="82" rx="12" fill="#FAF8F5" stroke="#E2E8F0" strokeWidth="2" />
            <path d="M16 32H144" stroke="#E2E8F0" strokeWidth="2" />
            <circle cx="30" cy="23" r="3" fill="#FF5722" />
            <circle cx="40" cy="23" r="3" fill="#CBD5E1" />
            <circle cx="50" cy="23" r="3" fill="#CBD5E1" />
            <text
              x="80"
              y="68"
              textAnchor="middle"
              fill="#0F172A"
              fontSize="26"
              fontWeight="700"
              fontFamily="sans-serif"
            >
              404
            </text>
            <path d="M54 78H106" stroke="#FF5722" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="4 4" />
          </svg>
        </div>
        <span className="inline-flex items-center rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
          Error 404
        </span>
        <Heading as="h1" className="mt-4">
          Page not found.
        </Heading>
        <Text variant="description" className="mx-auto mt-3 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </Text>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-lg border border-border bg-background px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30"
          >
            View Projects
          </Link>
        </div>
      </div>
    </section>
  )
}
