import React from 'react'
import Link from 'next/link'
import { Code2, Github, Linkedin } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container-app py-8 md:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="text-[20px] font-bold tracking-tight text-ink">
              Karan<span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-[280px] text-[14px] leading-[22px] text-muted">
              Frontend Developer building fast, accessible React &amp; Next.js products.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href="https://github.com/karankumbhare90"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink transition-colors hover:text-accent"
              >
                <Github size={18} strokeWidth={1.8} />
              </a>
              <a
                href="https://linkedin.com/in/karankumbhare"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink transition-colors hover:text-accent"
              >
                <Linkedin size={18} strokeWidth={1.8} />
              </a>
              <a
                href="https://leetcode.com/u/karankumbhare90"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink transition-colors hover:text-accent"
              >
                <Code2 size={18} strokeWidth={1.8} />
              </a>
            </div>
          </div>

          <div>
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
              Navigate
            </h6>
            <ul className="mt-3 space-y-2 text-[14px]">
              <li>
                <Link href="/#about" className="text-muted transition-colors hover:text-ink">
                  About
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-muted transition-colors hover:text-ink">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="text-muted transition-colors hover:text-ink">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-muted transition-colors hover:text-ink">
                  Blog
                </Link>
              </li>
            </ul>
            <p className="mt-4 text-[12px] text-muted">
              React · Next.js · TypeScript · Shopify · Payload CMS
            </p>
          </div>

          <div>
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
              Projects
            </h6>
            <ul className="mt-3 space-y-2 text-[14px]">
              <li>
                <Link href="/projects" className="text-muted transition-colors hover:text-ink">
                  KarLedger
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-muted transition-colors hover:text-ink">
                  DiffDarpan
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-muted transition-colors hover:text-ink">
                  Task Synthex
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-muted transition-colors hover:text-ink">
                  Dream Pixel AI
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
              Contact
            </h6>
            <ul className="mt-3 space-y-2 text-[14px] text-muted">
              <li>
                <a href="mailto:karankumbhare90@gmail.com" className="hover:text-ink">
                  karankumbhare90@gmail.com
                </a>
              </li>
              <li>Surat, Gujarat</li>
              <li className="font-medium text-success">Available for Frontend roles</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-[14px] text-muted md:flex-row md:items-center">
          <p>&copy; 2026 Karan Kumbhare. Built with Next.js.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-ink">
              Privacy
            </Link>
            <Link href="/sitemap.xml" className="hover:text-ink">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
