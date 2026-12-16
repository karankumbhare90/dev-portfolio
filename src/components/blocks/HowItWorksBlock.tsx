import React from 'react'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { IntroText } from '@/components/IntroText'
import { IntroLinks, type IntroLinkItem } from '@/components/IntroLinks'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'

export interface ProcessStepItem {
  title?: string | null
  description?: string | null
}

export interface HowItWorksProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  steps?: ProcessStepItem[] | null
  buttons?: IntroLinkItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function HowItWorksBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  steps,
  buttons,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: HowItWorksProps) {
  if (hideComponent) return null
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const validSteps = (steps ?? []).filter(
    (s) => Boolean(s?.title?.trim() || s?.description?.trim()),
  )

  if (!sub && !title && !desc && validSteps.length === 0) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`how-it-works ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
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

          {validSteps.length > 0 && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 content-wrap">
              {validSteps.map((step, idx) => (
                <Card key={`${step.title ?? 'step'}-${idx}`}>
                  <div className="mb-4 inline-flex h-8 w-8 items-center justify-center rounded-full bg-accent text-[14px] font-semibold text-white">
                    {idx + 1}
                  </div>
                  {step.title?.trim() && (
                    <Heading as="h3" className="text-[16px] leading-[24px]">
                      {step.title.trim()}
                    </Heading>
                  )}
                  {step.description?.trim() && (
                    <Text variant="description" className="mt-2">
                      {step.description.trim()}
                    </Text>
                  )}
                </Card>
              ))}
            </div>
          )}
          <IntroLinks links={buttons} textAlign={textAlign} />
        </div>
      </div>
    </section>
  )
}
