'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#tools' },
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border bg-card shadow-sm md:h-16">
      <div className="container-app flex h-full items-center justify-between">
        <Link href="/" className="text-[20px] font-bold tracking-tight text-ink">
          Karan<span className="text-accent">.</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] font-medium text-foreground transition-colors duration-150 hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/resume.pdf"
            className="inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink transition-colors duration-150 hover:bg-background"
          >
            Download CV
          </a>
          <Link
            href="/contact"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-accent-hover"
          >
            Hire Me
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-b border-border bg-card px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-[14px] font-medium text-foreground hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <a
                href="/resume.pdf"
                className="inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink"
              >
                Download CV
              </a>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-accent px-4 text-[14px] font-semibold text-white"
              >
                Hire Me
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
