import React from 'react'
import Link from 'next/link'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'
import {
  ArrowRight,
  Atom,
  Blocks,
  Box,
  Braces,
  Briefcase,
  Cloud,
  Code,
  Code2,
  Compass,
  Cpu,
  Database,
  ExternalLink,
  Figma,
  FileCode,
  FileText,
  FlaskConical,
  Folder,
  GitBranch,
  Github,
  Globe,
  HardDrive,
  Instagram,
  Layers,
  Layout,
  Leaf,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Network,
  Package,
  Palette,
  Phone,
  Rocket,
  Send,
  Server,
  Settings,
  Shield,
  ShoppingBag,
  Sparkles,
  Terminal,
  Triangle,
  Twitter,
  Wind,
  Workflow,
  Wrench,
  Youtube,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Heading } from '@/components/ui/Typography'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/links'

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
  Triangle,
  Cpu,
  Wind,
  Zap,
  Shield,
  Twitter,
  Youtube,
  Instagram,
  Atom,
  Braces,
  FileCode,
  Database,
  Server,
  ShoppingBag,
  GitBranch,
  Package,
  Palette,
  Layout,
  Cloud,
  Wrench,
  Sparkles,
  Blocks,
  Send,
  Code,
  HardDrive,
  Leaf,
  Box,
  Figma,
  Compass,
  FlaskConical,
  Network,
  Settings,
  Workflow,
  Rocket,
  Lock,
}

export interface HeroButtonItem extends PickerLinkItem {
  buttonStyle?: 'primary' | 'secondary' | 'ghost' | null
  buttonIcon?: string | null
  buttonIconPosition?: 'left' | 'right' | null
}

export interface HeroTechItem {
  techName?: string | null
  techIcon?: string | null
}

export interface HeroBannerProps {
  availabilityBadge?: string | null
  label?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  descriptionText?: string | null
  buttons?: HeroButtonItem[] | null
  fileTitle?: string | null
  fileBadge?: string | null
  fileCode?: string | null
  technologies?: HeroTechItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function HeroBannerBlock({
  availabilityBadge,
  label,
  heading,
  headingSize = 'h1',
  descriptionText,
  buttons,
  fileTitle,
  fileBadge,
  fileCode,
  technologies,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: HeroBannerProps) {
  if (hideComponent) return null
  const badge = availabilityBadge?.trim()
  const eyebrow = label?.trim()
  const title = heading?.trim()
  const desc = descriptionText?.trim()
  const codeTitle = fileTitle?.trim()
  const codeBadge = fileBadge?.trim()
  const code = fileCode?.trim()
  const validButtons = (buttons ?? []).filter((b) => Boolean(b?.label?.trim()))
  const validTechs = (technologies ?? []).filter((t) => Boolean(t?.techName?.trim()))
  const hasCodeCard = Boolean(codeTitle || code)

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`hero-banner ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
    >
      <div className="inner-wrap">
        <div className="container container-app">
          {badge && (
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-success-border bg-success-bg px-3 py-1 text-[12px] font-medium text-success">
              <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
              {badge}
            </div>
          )}

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div
              className={`${hasCodeCard ? 'lg:col-span-7' : 'lg:col-span-12'} ${getTextAlignment(textAlign)}`}
            >
            {eyebrow && <Heading as="h6">{eyebrow}</Heading>}
            {title && (
              <Heading as={headingSize || 'h1'} hero={headingSize === 'h1' || !headingSize} className="mt-2">
                {title}
              </Heading>
            )}
            {desc && (
              <p className="mt-4 max-w-2xl text-[16px] leading-[26px] text-foreground">{desc}</p>
            )}
            {validButtons.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {validButtons.map((btn) => {
                  const href = resolvePickerUrl(btn)
                  const styleClass =
                    btn.buttonStyle === 'secondary'
                      ? 'inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-border bg-card px-5 text-[16px] font-semibold text-ink transition-colors hover:bg-background sm:w-auto'
                      : btn.buttonStyle === 'ghost'
                        ? 'inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg px-3 text-[14px] font-medium text-ink transition-colors hover:bg-navy-50 sm:w-auto'
                        : 'inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 text-[16px] font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto'
                  const BtnIcon = btn.buttonIcon ? ICON_MAP[btn.buttonIcon] : undefined
                  const iconPos = btn.buttonIconPosition || 'left'
                  return (
                    <Link
                      key={`${btn.label}-${href}`}
                      href={href}
                      target={btn.openInNewTab ? '_blank' : undefined}
                      rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                      className={styleClass}
                    >
                      {BtnIcon && iconPos === 'left' && <BtnIcon size={18} strokeWidth={1.8} aria-hidden="true" />}
                      {btn.label}
                      {BtnIcon && iconPos === 'right' && <BtnIcon size={18} strokeWidth={1.8} aria-hidden="true" />}
                    </Link>
                  )
                })}
              </div>
            )}
          </div>

          {hasCodeCard && (
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                {(codeTitle || codeBadge) && (
                  <div className="flex items-center justify-between border-b border-border bg-background px-4 py-2.5">
                    <span className="font-mono text-[13px] font-medium text-ink">
                      {codeTitle}
                    </span>
                    {codeBadge && (
                      <span className="rounded-md border border-border bg-card px-2 py-0.5 text-[12px] font-medium text-muted">
                        {codeBadge}
                      </span>
                    )}
                  </div>
                )}
                {code && (
                  <pre className="overflow-x-auto bg-code-bg p-4 font-mono text-[13px] leading-[20px] text-ink">
                    <code>{code}</code>
                  </pre>
                )}
              </div>
            </div>
          )}
        </div>

        {validTechs.length > 0 && (
          <div className="relative mt-10 overflow-hidden border-t border-border pt-6">
            <div
              className={`pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r ${
                backgroundColor === 'white' ? 'from-card' : 'from-background'
              } to-transparent`}
              aria-hidden="true"
            />
            <div
              className={`pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l ${
                backgroundColor === 'white' ? 'from-card' : 'from-background'
              } to-transparent`}
              aria-hidden="true"
            />
            <div
              className="animate-marquee gap-2.5"
              style={{ animationDuration: `${Math.max(16, validTechs.length * 3.5)}s` }}
            >
              {[...validTechs, ...validTechs].map((tech, idx) => {
                const IconComp = tech.techIcon ? ICON_MAP[tech.techIcon] : undefined
                return (
                  <span
                    key={`${tech.techName}-${idx}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-[13px] font-medium text-ink"
                  >
                    {IconComp && <IconComp size={14} strokeWidth={1.8} aria-hidden="true" />}
                    {tech.techName}
                  </span>
                )
              })}
            </div>
          </div>
        )}
        </div>
      </div>
    </section>
  )
}
