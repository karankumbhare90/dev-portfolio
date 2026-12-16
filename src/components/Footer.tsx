import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import {
  ArrowRight,
  Briefcase,
  Code2,
  Cpu,
  ExternalLink,
  FileText,
  Folder,
  Github,
  Globe,
  Instagram,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Shield,
  Terminal,
  Twitter,
  Youtube,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const ICON_MAP: Record<string, LucideIcon> = {
  Github,
  Linkedin,
  Code2,
  Globe,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ArrowRight,
  FileText,
  Briefcase,
  Folder,
  Layers,
  Terminal,
  Cpu,
  Zap,
  Shield,
  Twitter,
  Youtube,
  Instagram,
}

export interface FooterSocialItem {
  label: string
  href: string
  icon?: string
  openInNewTab?: boolean
}

export interface FooterLinkItem {
  label: string
  href: string
  openInNewTab?: boolean
}

export interface FooterColumn {
  heading: string
  links: FooterLinkItem[]
}

export interface FooterProps {
  siteName?: string | null
  logoUrl?: string | null
  description?: string | null
  copyrightText?: string | null
  columns?: FooterColumn[] | null
  leftText?: string | null
  rightLinks?: FooterLinkItem[] | null
  socialLinks?: FooterSocialItem[] | null
  openRoles?: string | null
  shortLocation?: string | null
  email?: string | null
}

export function Footer({
  siteName,
  logoUrl,
  description,
  copyrightText,
  columns,
  leftText,
  rightLinks,
  socialLinks,
  openRoles,
  shortLocation,
  email,
}: FooterProps) {
  const brandName = siteName?.trim()
  const logo = logoUrl?.trim()
  const desc = description?.trim()
  const copy = copyrightText?.trim()
  const contactEmail = email?.trim()
  const location = shortLocation?.trim()
  const roles = openRoles?.trim()
  const bottomLeft = leftText?.trim()
  const hasContactInfo = Boolean(contactEmail || location || roles)
  const hasBottomBar = Boolean(bottomLeft || copy || (rightLinks && rightLinks.length > 0))

  return (
    <footer className="border-t border-border bg-card">
      <div className="container-app py-8 md:py-12">
        <div className="grid grid-cols-1 xs:grid-cols-2 gap-8 lg:grid-cols-4">
          <div className="xs:col-span-2 md:col-span-1">
            {logo ? (
              <Link href="/" className="inline-flex items-center">
                <Image
                  src={logo}
                  alt={brandName || 'Footer Logo'}
                  width={120}
                  height={32}
                  className="h-8 w-auto object-contain"
                />
              </Link>
            ) : (
              brandName && (
                <Link href="/" className="text-[20px] font-bold tracking-tight text-ink">
                  {brandName}
                  <span className="text-accent">.</span>
                </Link>
              )
            )}
            {desc && <p className="mt-3 w-full text-[14px] leading-[22px] text-muted">{desc}</p>}
            {socialLinks && socialLinks.length > 0 && (
              <div className="mt-4 flex items-center gap-3">
                {socialLinks.map((item) => {
                  const IconComponent = (item.icon && ICON_MAP[item.icon]) || Globe
                  return (
                    <a
                      key={`${item.label}-${item.href}`}
                      href={item.href}
                      target={item.openInNewTab !== false ? '_blank' : undefined}
                      rel={item.openInNewTab !== false ? 'noopener noreferrer' : undefined}
                      aria-label={item.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-ink transition-colors hover:text-accent"
                    >
                      <IconComponent size={18} strokeWidth={1.8} />
                    </a>
                  )
                })}
              </div>
            )}
          </div>

          {columns &&
            columns.length > 0 &&
            columns.slice(0, 2).map((col) => (
              <div key={col.heading}>
                <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                  {col.heading}
                </h6>
                {col.links.length > 0 && (
                  <ul className="mt-3 space-y-2 text-[14px]">
                    {col.links.map((item) => (
                      <li key={`${col.heading}-${item.label}`}>
                        <Link
                          href={item.href}
                          target={item.openInNewTab ? '_blank' : undefined}
                          rel={item.openInNewTab ? 'noopener noreferrer' : undefined}
                          className="text-muted transition-colors hover:text-ink"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}

          {hasContactInfo && (
            <div className="xs:col-span-2 md:col-span-1">
              <h6 className="text-[12px] font-semibold uppercase tracking-[0.06em] text-muted">
                Contact
              </h6>
              <ul className="mt-3 space-y-2 text-[14px] text-muted">
                {contactEmail && (
                  <li>
                    <a href={`mailto:${contactEmail}`} className="hover:text-ink">
                      {contactEmail}
                    </a>
                  </li>
                )}
                {location && <li>{location}</li>}
                {roles && <li className="font-medium text-success">{roles}</li>}
              </ul>
            </div>
          )}
        </div>

        {hasBottomBar && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-[14px] text-muted lg:flex-row md:items-center">
            {bottomLeft ? <p>{bottomLeft}</p> : <span />}
            <div className="flex flex-wrap items-center gap-6">
              {copy && <p>{copy}</p>}
              {rightLinks &&
                rightLinks.length > 0 &&
                rightLinks.map((item) => (
                  <Link key={item.label} href={item.href} className="hover:text-ink">
                    {item.label}
                  </Link>
                ))}
            </div>
          </div>
        )}
      </div>
    </footer>
  )
}
