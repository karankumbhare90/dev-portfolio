'use client'

import { useEffect, useState } from 'react'

export interface TocHeading {
  id: string
  text: string
}

export function BlogToc({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id || '')

  useEffect(() => {
    if (headings.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible?.target?.id) {
          setActiveId(visible.target.id)
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0 },
    )

    for (const h of headings) {
      const el = document.getElementById(h.id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <aside className="mb-8 lg:mb-0">
      <div className="rounded-xl border border-border bg-card p-4 lg:sticky lg:top-24">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
          On This Page
        </p>
        <nav aria-label="Table of contents" className="mt-3">
          <ul className="space-y-2 text-xs">
            {headings.map((h, idx) => {
              const isActive = activeId === h.id
              return (
                <li key={`${h.id}-${idx}`}>
                  <a
                    href={`#${h.id}`}
                    onClick={() => setActiveId(h.id)}
                    className={`block leading-snug transition-colors hover:text-accent ${
                      isActive ? 'font-medium text-accent' : 'text-muted'
                    }`}
                  >
                    {h.text}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </aside>
  )
}
