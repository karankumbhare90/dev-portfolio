import React from 'react'

export default function StyleTestPage() {
  return (
    <div className="container-app space-y-12 py-8 md:py-12">
      <section className="space-y-4">
        <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
          TYPOGRAPHY
        </h6>
        <h1 className="text-[28px] leading-[36px] font-bold tracking-[-0.02em] text-ink">
          H1 Heading (28px / 36px)
        </h1>
        <h2 className="text-[20px] leading-[28px] font-semibold tracking-[-0.01em] text-ink md:text-[22px] md:leading-[30px]">
          H2 Section Heading (22px / 30px)
        </h2>
        <h3 className="text-[18px] leading-[26px] font-semibold text-ink">H3 Subheading</h3>
        <h4 className="text-[16px] leading-[24px] font-semibold text-ink">H4 Title</h4>
        <h5 className="text-[14px] leading-[22px] font-semibold text-ink">H5 Small Title</h5>
        <p className="text-[14px] leading-[22px] text-foreground">
          Body text (14px / 22px Foreground) with an{' '}
          <a href="#links" className="text-accent underline">
            inline Accent Orange link
          </a>
          .
        </p>
        <p className="text-[14px] leading-[22px] text-muted">
          Description text (14px / 22px Muted) — used for every card, feature, and section.
        </p>
        <p className="font-mono text-[13px] leading-[20px] font-medium text-ink">
          Mono text: React · Next.js · TypeScript
        </p>
      </section>

      <section className="space-y-4">
        <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
          BUTTONS &amp; BADGES
        </h6>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-[14px] font-semibold text-white hover:bg-accent-hover"
          >
            Hire Me
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink hover:bg-background"
          >
            Download CV
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-[14px] font-medium text-ink hover:bg-navy-50"
          >
            View Project
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-success-border bg-success-bg px-2.5 py-1 text-[12px] font-medium text-success">
            Live
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-neutral-badge-bg px-2.5 py-1 text-[12px] font-medium text-neutral-badge">
            Code Only
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-warning-border bg-warning-bg px-2.5 py-1 text-[12px] font-medium text-warning">
            In Progress
          </span>
        </div>
      </section>

      <section className="space-y-4">
        <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
          TABLE
        </h6>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="h-10 border-b border-border bg-background text-[12px] font-semibold uppercase tracking-[0.04em] text-muted">
                <th className="px-4">Project</th>
                <th className="px-4">Status</th>
                <th className="px-4 text-right">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[14px]">
              <tr className="h-12 hover:bg-background">
                <td className="px-4 font-medium text-ink">KarLedger</td>
                <td className="px-4 text-warning">In Progress</td>
                <td className="px-4 text-right tabular-nums text-muted">2026</td>
              </tr>
              <tr className="h-12 hover:bg-background">
                <td className="px-4 font-medium text-ink">Task Synthex</td>
                <td className="px-4 text-success">Live</td>
                <td className="px-4 text-right tabular-nums text-muted">2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
