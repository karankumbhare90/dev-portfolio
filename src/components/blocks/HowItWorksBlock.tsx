import React from 'react'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'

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
}

export function HowItWorksBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  steps,
}: HowItWorksProps) {
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const validSteps = (steps ?? []).filter(
    (s) => Boolean(s?.title?.trim() || s?.description?.trim()),
  )

  if (!sub && !title && !desc && validSteps.length === 0) return null

  return (
    <section className="container-app py-8 md:py-12">
      {(sub || title || desc) && (
        <div className="mb-8 space-y-2">
          {sub && <Heading as="h6">{sub}</Heading>}
          {title && <Heading as={headingSize || 'h2'}>{title}</Heading>}
          {desc && <Text variant="description">{desc}</Text>}
        </div>
      )}

      {validSteps.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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
    </section>
  )
}
