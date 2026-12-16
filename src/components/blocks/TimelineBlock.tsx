import React from 'react'
import { Briefcase, GraduationCap } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { IntroText } from '@/components/IntroText'
import { IntroLinks, type IntroLinkItem } from '@/components/IntroLinks'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'
import { ICON_MAP } from '@/lib/icons'

export interface TimelineEntry {
  date?: string | null
  title?: string | null
  description?: string | null
}

export interface AchievementItem {
  icon?: string | null
  title?: string | null
  description?: string | null
}

export interface TimelineBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  experienceTitle?: string | null
  experienceItems?: TimelineEntry[] | null
  educationTitle?: string | null
  educationItems?: TimelineEntry[] | null
  achievements?: AchievementItem[] | null
  buttons?: IntroLinkItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function TimelineBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  experienceTitle,
  experienceItems,
  educationTitle,
  educationItems,
  achievements,
  buttons,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: TimelineBlockProps) {
  if (hideComponent) return null
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const expTitle = experienceTitle?.trim() || 'Experience'
  const eduTitle = educationTitle?.trim() || 'Education'
  const expList = (experienceItems ?? []).filter((i) => Boolean(i?.title?.trim() || i?.date?.trim()))
  const eduList = (educationItems ?? []).filter((i) => Boolean(i?.title?.trim() || i?.date?.trim()))
  const achList = (achievements ?? []).filter((a) => Boolean(a?.title?.trim()))

  if (!sub && !title && !desc && expList.length === 0 && eduList.length === 0 && achList.length === 0) {
    return null
  }

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`timeline ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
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
              className="mb-0"
            />
          )}

      {(expList.length > 0 || eduList.length > 0) && (
        <div className="content-wrap grid grid-cols-1 gap-6 lg:grid-cols-2 text-left">
          {expList.length > 0 && (
            <Card>
              <div className="mb-5 flex items-center gap-2 text-ink">
                <Briefcase size={20} strokeWidth={1.8} aria-hidden="true" />
                <Heading as="h3" className="text-[16px] leading-[24px]">
                  {expTitle}
                </Heading>
              </div>
              <div className="space-y-6 border-l border-border pl-4">
                {expList.map((item, idx) => (
                  <div key={`exp-${idx}`}>
                    {item.date?.trim() && (
                      <p className="font-mono text-[12px] leading-[18px] text-muted">
                        {item.date.trim()}
                      </p>
                    )}
                    {item.title?.trim() && (
                      <Heading as="h4" className="mt-1 text-[15px] leading-[22px]">
                        {item.title.trim()}
                      </Heading>
                    )}
                    {item.description?.trim() && (
                      <Text variant="description" className="mt-1">
                        {item.description.trim()}
                      </Text>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}

          {eduList.length > 0 && (
            <Card>
              <div className="mb-5 flex items-center gap-2 text-ink">
                <GraduationCap size={20} strokeWidth={1.8} aria-hidden="true" />
                <Heading as="h3" className="text-[16px] leading-[24px]">
                  {eduTitle}
                </Heading>
              </div>
              <div className="space-y-6 border-l border-border pl-4">
                {eduList.map((item, idx) => (
                  <div key={`edu-${idx}`}>
                    {item.date?.trim() && (
                      <p className="font-mono text-[12px] leading-[18px] text-muted">
                        {item.date.trim()}
                      </p>
                    )}
                    {item.title?.trim() && (
                      <Heading as="h4" className="mt-1 text-[15px] leading-[22px]">
                        {item.title.trim()}
                      </Heading>
                    )}
                    {item.description?.trim() && (
                      <Text variant="description" className="mt-1">
                        {item.description.trim()}
                      </Text>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>
      )}

      {achList.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3 text-left">
          {achList.map((item, idx) => {
            const IconComp = item.icon ? ICON_MAP[item.icon] : undefined
            return (
              <Card key={`ach-${idx}`} className="flex items-start gap-3">
                {IconComp && (
                  <div className="mt-0.5 shrink-0 text-ink">
                    <IconComp size={20} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                )}
                <div>
                  {item.title?.trim() && (
                    <Heading as="h4" className="text-[14px] leading-[20px]">
                      {item.title.trim()}
                    </Heading>
                  )}
                  {item.description?.trim() && (
                    <Text variant="caption" className="mt-0.5">
                      {item.description.trim()}
                    </Text>
                  )}
                </div>
              </Card>
            )
          })}
        </div>
      )}
          <IntroLinks links={buttons} textAlign={textAlign} />
        </div>
      </div>
    </section>
  )
}
