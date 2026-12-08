import React from 'react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <section className="container-app py-12 md:py-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-success-border bg-success-bg px-3 py-1 text-[12px] font-medium text-success">
        <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
        Open to Frontend roles
      </div>
      <h6 className="mt-4 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
        KARAN KUMBHARE — FRONTEND DEVELOPER
      </h6>
      <h1 className="mt-2 text-[32px] leading-[40px] font-bold tracking-[-0.02em] text-ink md:text-[44px] md:leading-[52px]">
        I build fast, accessible web apps in React &amp; Next.js.
      </h1>
      <p className="mt-4 max-w-2xl text-[16px] leading-[26px] text-foreground">
        1y 10m building production React / Next.js / TypeScript apps at Digiwhiz, with a Shopify OS
        2.0 migration as my strongest work.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link
          href="/contact"
          className="inline-flex h-11 items-center justify-center rounded-lg bg-accent px-5 text-[16px] font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Hire Me
        </Link>
        <a
          href="/resume.pdf"
          className="inline-flex h-11 items-center justify-center rounded-lg border border-border bg-card px-5 text-[16px] font-semibold text-ink transition-colors hover:bg-background"
        >
          Download CV
        </a>
        <Link
          href="/style-test"
          className="inline-flex h-11 items-center justify-center px-3 text-[14px] font-medium text-ink hover:underline"
        >
          Style Test →
        </Link>
      </div>
    </section>
  )
}
