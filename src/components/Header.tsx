'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'

export interface HeaderNavLink {
  label: string
  href: string
  title?: string
  openInNewTab?: boolean
}

export interface HeaderButtonLink {
  label: string
  href: string
  buttonStyle?: 'primary' | 'secondary' | 'ghost'
  openInNewTab?: boolean
}

export interface HeaderProps {
  siteName?: string | null
  logoUrl?: string | null
  navLinks?: HeaderNavLink[] | null
  topHeaderLinks?: HeaderButtonLink[] | null
}

export function Header({ siteName, logoUrl, navLinks, topHeaderLinks }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const links = navLinks ?? []
  const buttons = (topHeaderLinks ?? []).slice(0, 2)
  const brandName = siteName?.trim()
  const logo = logoUrl?.trim()
  const hasMobileContent = links.length > 0 || buttons.length > 0

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-border bg-card shadow-sm lg:h-16">
      <div className="container container-app mx-auto flex h-full items-center justify-between">
        {logo ? (
          <Link href="/" className="inline-flex items-center">
            <Image
              src={logo}
              alt={brandName || 'Site Logo'}
              width={120}
              height={32}
              className="h-8 w-auto object-contain"
              priority
            />
          </Link>
        ) : brandName ? (
          <Link href="/" className="text-[20px] font-bold tracking-tight text-ink">
            {brandName}
            <span className="text-accent">.</span>
          </Link>
        ) : (
          <span />
        )}

        {links.length > 0 && (
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {links.map((item) => (
              <Link
                key={`${item.label}-${item.href}`}
                href={item.href}
                title={item.title}
                target={item.openInNewTab ? '_blank' : undefined}
                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                className="text-[14px] font-medium text-foreground transition-colors duration-150 hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}

        {buttons.length > 0 && (
          <div className="hidden items-center gap-3 lg:flex">
            {buttons.map((btn) => (
              <Link
                key={`btn-${btn.label}-${btn.href}`}
                href={btn.href}
                target={btn.openInNewTab ? '_blank' : undefined}
                rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                className={
                  btn.buttonStyle === 'secondary'
                    ? 'inline-flex h-10 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink transition-colors duration-150 hover:bg-background'
                    : 'inline-flex h-10 items-center justify-center rounded-lg bg-accent px-4 text-[14px] font-semibold text-white transition-colors duration-150 hover:bg-accent-hover'
                }
              >
                {btn.label}
              </Link>
            ))}
          </div>
        )}

        {hasMobileContent && (
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} strokeWidth={1.8} /> : <Menu size={20} strokeWidth={1.8} />}
          </button>
        )}
      </div>

      {mobileOpen && hasMobileContent && (
        <div className="border-b border-border bg-card px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {links.map((item) => (
              <Link
                key={`mobile-${item.label}-${item.href}`}
                href={item.href}
                title={item.title}
                target={item.openInNewTab ? '_blank' : undefined}
                rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center text-[14px] font-medium text-foreground hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            {buttons.length > 0 && (
              <div className="mt-2 flex flex-col gap-2">
                {buttons.map((btn) => (
                  <Link
                    key={`mobile-btn-${btn.label}-${btn.href}`}
                    href={btn.href}
                    target={btn.openInNewTab ? '_blank' : undefined}
                    rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                    onClick={() => setMobileOpen(false)}
                    className={
                      btn.buttonStyle === 'secondary'
                        ? 'inline-flex h-11 w-full items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink'
                        : 'inline-flex h-11 w-full items-center justify-center rounded-lg bg-accent px-4 text-[14px] font-semibold text-white'
                    }
                  >
                    {btn.label}
                  </Link>
                ))}
              </div>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
