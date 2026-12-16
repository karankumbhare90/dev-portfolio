'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, Clock, Code2 } from 'lucide-react'
import { Badge, TechTag } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { IntroText } from '@/components/IntroText'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'
import { ICON_MAP } from '@/lib/icons'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/links'

export interface ProjectListingItem {
  id: string | number
  title: string
  description?: string | null
  slug: string
  status: 'Live' | 'Code Only' | 'In Progress'
  categoryName?: string | null
  coverUrl?: string | null
  coverAlt?: string | null
  techTags?: string[]
}

export interface ProjectListingButton extends PickerLinkItem {
  buttonStyle?: 'primary' | 'secondary' | 'ghost' | null
  buttonIcon?: string | null
  buttonIconPosition?: 'left' | 'right' | null
}

export interface ProjectListingBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  limit?: number | null
  buttons?: ProjectListingButton[] | null
  projects?: ProjectListingItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function ProjectListingBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  limit = 4,
  buttons,
  projects,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: ProjectListingBlockProps) {
  const [activeCategory, setActiveCategory] = useState<string>('All')
  if (hideComponent) return null
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const allProjects = projects ?? []
  const maxItems = Math.max(1, limit || 4)

  const categories = Array.from(
    new Set(allProjects.map((p) => p.categoryName?.trim()).filter((c): c is string => Boolean(c))),
  )

  const filtered = (
    activeCategory === 'All'
      ? allProjects
      : allProjects.filter((p) => p.categoryName === activeCategory)
  ).slice(0, maxItems)

  const btn = (buttons ?? []).find((b) => Boolean(b?.label?.trim()))

  if (!sub && !title && !desc && allProjects.length === 0 && !btn) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`project-listing ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
    >
      <div className="inner-wrap">
        <div className="container container-app">
          {(sub || title || desc) && (
            <IntroText
              subheading={sub}
              heading={title}
              headingSize={headingSize}
              description={desc}
              textAlign={textAlign}
              className="mb-6"
            />
          )}

      {categories.length > 0 && (
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex h-9 items-center rounded-lg px-3.5 text-[14px] font-medium transition-colors ${
                activeCategory === cat
                  ? 'bg-accent text-white'
                  : 'border border-border bg-card text-ink hover:bg-background'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      {filtered.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => {
            const statusVariant =
              project.status === 'Live'
                ? 'live'
                : project.status === 'Code Only'
                  ? 'codeOnly'
                  : 'inProgress'

            return (
              <Card key={project.id} hoverable className="flex flex-col overflow-hidden !p-0">
                {project.coverUrl && (
                  <Link href={`/projects/${project.slug}`} className="block aspect-video overflow-hidden">
                    <Image
                      src={project.coverUrl}
                      alt={project.coverAlt || project.title}
                      width={640}
                      height={360}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                )}
                <div className="flex flex-1 flex-col p-4 md:p-6">
                  <div className="flex items-start justify-between gap-3">
                    <Heading as="h3" className="text-[16px] leading-[24px]">
                      <Link href={`/projects/${project.slug}`} className="hover:text-accent">
                        {project.title}
                      </Link>
                    </Heading>
                    <Badge variant={statusVariant} className="shrink-0">
                      {project.status === 'Live' ? (
                        <CheckCircle2 size={13} strokeWidth={1.8} aria-hidden="true" />
                      ) : project.status === 'Code Only' ? (
                        <Code2 size={13} strokeWidth={1.8} aria-hidden="true" />
                      ) : (
                        <Clock size={13} strokeWidth={1.8} aria-hidden="true" />
                      )}
                      {project.status}
                    </Badge>
                  </div>
                  {project.description && (
                    <Text variant="description" className="mt-2 line-clamp-2">
                      {project.description}
                    </Text>
                  )}
                  {(project.techTags ?? []).length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {(project.techTags ?? []).slice(0, 4).map((tag, idx) => (
                        <TechTag key={`${tag}-${idx}`}>{tag}</TechTag>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto pt-4">
                    <div className="border-t border-border pt-4">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-[14px] font-medium text-accent hover:underline"
                      >
                        View Projects →
                      </Link>
                    </div>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      {btn?.label?.trim() && (
        <div className="mt-6">
          {(() => {
            const href = resolvePickerUrl(btn)
            const BtnIcon = btn.buttonIcon ? ICON_MAP[btn.buttonIcon] : undefined
            const iconPos = btn.buttonIconPosition || 'left'
            const styleClass =
              btn.buttonStyle === 'primary'
                ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[14px] font-semibold text-white transition-colors hover:bg-accent-hover'
                : btn.buttonStyle === 'ghost'
                  ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-[14px] font-medium text-ink transition-colors hover:bg-navy-50'
                  : 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-background'
            return (
              <Link
                href={href}
                target={btn.openInNewTab ? '_blank' : undefined}
                rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                className={styleClass}
              >
                {BtnIcon && iconPos === 'left' && (
                  <BtnIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                )}
                {btn.label}
                {BtnIcon && iconPos === 'right' && (
                  <BtnIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                )}
              </Link>
            )
          })()}
        </div>
      )}
        </div>
      </div>
    </section>
  )
}
