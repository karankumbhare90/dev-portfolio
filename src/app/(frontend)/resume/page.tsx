import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Mail, MapPin, Phone } from 'lucide-react'
import {
  getGlobalSettingsCached,
  getHomePageCached,
  getNavigationCached,
  getProjectsCached,
  getResumeCached,
} from '@/lib/siteData'
import { PrintResumeButton } from '@/components/PrintResumeButton'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/links'
import { isSafeUrl } from '@/lib/security'

export const metadata: Metadata = {
  title: 'Resume — Karan Kumbhare',
  description: 'A4 print-ready resume for Karan Kumbhare — Frontend / React / Next.js Developer.',
}

interface ExperienceItem {
  id?: string | null
  role: string
  period: string
  bullets?: Array<{ id?: string | null; text: string }> | null
}

interface SkillGroupItem {
  id?: string | null
  category: string
  items: string
}

interface EducationItem {
  id?: string | null
  degree: string
  period: string
  score?: string | null
}

export default async function ResumePage() {
  const [resume, globalSettings, navigation, projects, homePage] = await Promise.all([
    getResumeCached(),
    getGlobalSettingsCached(),
    getNavigationCached(),
    getProjectsCached(),
    getHomePageCached(),
  ])

  const r = resume as Record<string, unknown> | null
  const gs = globalSettings as Record<string, unknown> | null
  const nav = navigation as Record<string, unknown> | null

  const fullName =
    (typeof r?.fullName === 'string' && r.fullName.trim()) ||
    (typeof gs?.siteName === 'string' && gs.siteName.trim()) ||
    'Karan Kumbhare'

  const role =
    (typeof r?.role === 'string' && r.role.trim()) ||
    'Frontend / React / Next.js Developer'

  const availabilityBadge =
    (typeof r?.availabilityBadge === 'string' && r.availabilityBadge.trim()) ||
    'Open to Frontend roles'

  const summary =
    (typeof r?.summary === 'string' && r.summary.trim()) ||
    'Frontend Developer with production experience building accessible, responsive web applications in React, Next.js, and TypeScript.'

  const email = typeof gs?.emailAddress === 'string' ? gs.emailAddress : ''
  const phone = typeof gs?.phoneNumber === 'string' ? gs.phoneNumber : ''
  const location = typeof gs?.address === 'string' ? gs.address : ''

  const socialLinks = Array.isArray(nav?.socialLinks)
    ? (nav.socialLinks as PickerLinkItem[])
        .map((s) => ({
          label: typeof s.label === 'string' ? s.label : '',
          url: resolvePickerUrl(s),
        }))
        .filter((s) => s.url !== '#' && isSafeUrl(s.url))
    : []

  const homeBlocks = Array.isArray((homePage as unknown as Record<string, unknown> | null)?.blocks)
    ? ((homePage as unknown as Record<string, unknown>).blocks as Array<Record<string, unknown>>)
    : []
  const timelineBlock = homeBlocks.find((b) => b.blockType === 'timeline')

  const resumeExperience = Array.isArray(r?.experience) ? (r.experience as ExperienceItem[]) : []
  const timelineExperience: ExperienceItem[] = Array.isArray(timelineBlock?.experienceItems)
    ? (timelineBlock.experienceItems as Array<{ id?: string; title?: string; date?: string; description?: string }>).map(
        (item) => ({
          id: item.id,
          role: item.title || '',
          period: item.date || '',
          bullets: item.description ? [{ text: item.description }] : [],
        }),
      )
    : []
  const experience = resumeExperience.length > 0 ? resumeExperience : timelineExperience

  const skillGroups = Array.isArray(r?.skillGroups) ? (r.skillGroups as SkillGroupItem[]) : []

  const resumeEducation = Array.isArray(r?.education) ? (r.education as EducationItem[]) : []
  const timelineEducation: EducationItem[] = Array.isArray(timelineBlock?.educationItems)
    ? (timelineBlock.educationItems as Array<{ id?: string; title?: string; date?: string; description?: string }>).map(
        (item) => ({
          id: item.id,
          degree: item.title || '',
          period: item.date || '',
          score: item.description || '',
        }),
      )
    : []
  const education = resumeEducation.length > 0 ? resumeEducation : timelineEducation

  const maxProjects = typeof r?.maxProjects === 'number' && r.maxProjects > 0 ? r.maxProjects : 4
  const projectList = Array.isArray(projects) ? projects.slice(0, maxProjects) : []

  const hireMeLabel = (typeof r?.hireMeLabel === 'string' && r.hireMeLabel.trim()) || 'Hire Me'
  const hireMeHref =
    typeof r?.hireMeHref === 'string' && isSafeUrl(r.hireMeHref) ? r.hireMeHref : '/#contact'

  return (
    <section className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 print:max-w-none print:p-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="flex items-center gap-3">
          <PrintResumeButton />
          <Link
            href={hireMeHref}
            className="inline-flex items-center rounded-lg bg-[#FF5722] px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
          >
            {hireMeLabel}
          </Link>
        </div>
      </div>

      {/* A4 Resume Sheet */}
      <article className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-10 print:rounded-none print:border-0 print:bg-white print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-border pb-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {fullName}
              </h1>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{role}</p>
            </div>
            {availabilityBadge && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {availabilityBadge}
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
            {location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {location}
              </span>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                {email}
              </a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className="inline-flex items-center gap-1 hover:text-foreground">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {phone}
              </a>
            )}
          </div>

          {socialLinks.length > 0 && (
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              {socialLinks.map((social, idx) => (
                <a
                  key={`${social.url}-${idx}`}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  {social.label || social.url}
                </a>
              ))}
            </div>
          )}
        </header>

        {/* Summary */}
        <div className="mt-5">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Summary
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-foreground/90 sm:text-sm">{summary}</p>
        </div>

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mt-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Experience
            </h2>
            <div className="mt-2.5 space-y-4">
              {experience.map((exp, idx) => (
                <div key={exp.id || idx}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-foreground">{exp.role}</h3>
                    <span className="text-xs text-muted-foreground">{exp.period}</span>
                  </div>
                  {Array.isArray(exp.bullets) && exp.bullets.length > 0 && (
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-foreground/85">
                      {exp.bullets.map((b, bIdx) => (
                        <li key={b.id || bIdx}>{b.text}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects (auto-pulled from Projects collection) */}
        {projectList.length > 0 && (
          <div className="mt-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Projects
            </h2>
            <div className="mt-2.5 space-y-3">
              {projectList.map((proj) => {
                const p = proj as unknown as Record<string, unknown>
                const title = typeof p.title === 'string' ? p.title : ''
                const slug = typeof p.slug === 'string' ? p.slug : ''
                const status = typeof p.status === 'string' ? p.status : ''
                const shortDesc =
                  (typeof p.listingSummary === 'string' && p.listingSummary.trim()) ||
                  (typeof p.shortDescription === 'string' && p.shortDescription.trim()) ||
                  ''
                const techList = Array.isArray(p.techTags)
                  ? (p.techTags as Array<{ tag?: string } | string>)
                      .map((t) => (typeof t === 'string' ? t : t?.tag || ''))
                      .filter(Boolean)
                      .slice(0, 4)
                  : typeof p.techStack === 'string'
                    ? p.techStack
                        .split(',')
                        .map((t) => t.trim())
                        .filter(Boolean)
                        .slice(0, 4)
                    : []

                return (
                  <div key={String(p.id || slug || title)}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <Link
                        href={slug ? `/projects/${slug}` : '/projects'}
                        className="text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {title}
                      </Link>
                      <span className="text-xs text-muted-foreground">
                        {[techList.join(', '), status].filter(Boolean).join(' · ')}
                      </span>
                    </div>
                    {shortDesc && (
                      <p className="mt-0.5 text-xs leading-relaxed text-foreground/80">{shortDesc}</p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Technical Skills */}
        {skillGroups.length > 0 && (
          <div className="mt-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Technical Skills
            </h2>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {skillGroups.map((group, idx) => (
                <p key={group.id || idx} className="text-xs leading-relaxed text-foreground/90">
                  <span className="font-semibold text-foreground">{group.category}: </span>
                  {group.items}
                </p>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mt-6">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Education
            </h2>
            <div className="mt-2.5 space-y-2.5">
              {education.map((edu, idx) => (
                <div key={edu.id || idx}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xs font-semibold text-foreground sm:text-sm">
                      {edu.degree}
                    </h3>
                    <span className="text-xs text-muted-foreground">{edu.period}</span>
                  </div>
                  {edu.score && <p className="text-xs text-muted-foreground">{edu.score}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
      </article>
    </section>
  )
}
