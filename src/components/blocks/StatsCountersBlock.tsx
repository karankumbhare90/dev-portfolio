import React from 'react'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'

export interface StatsCardItem {
  cardHeading?: string | null
  description?: string | null
  content?: string | null
}

export interface StatsCountersProps {
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  subheading?: string | null
  description?: string | null
  contentText?: string | null
  cards?: StatsCardItem[] | null
}

export function StatsCountersBlock({
  heading,
  headingSize = 'h2',
  subheading,
  description,
  contentText,
  cards,
}: StatsCountersProps) {
  const title = heading?.trim()
  const sub = subheading?.trim()
  const desc = description?.trim()
  const body = contentText?.trim()
  const validCards = (cards ?? []).filter(
    (c) => Boolean(c?.cardHeading?.trim() || c?.description?.trim() || c?.content?.trim()),
  )

  if (!title && !sub && !desc && !body && validCards.length === 0) return null

  return (
    <section className="container-app py-8 md:py-12">
      {(title || sub || desc || body) && (
        <div className="mb-6 space-y-2">
          {sub && <Heading as="h6">{sub}</Heading>}
          {title && <Heading as={headingSize || 'h2'}>{title}</Heading>}
          {desc && <Text variant="description">{desc}</Text>}
          {body && <Text variant="body">{body}</Text>}
        </div>
      )}

      {validCards.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {validCards.map((card, idx) => (
            <Card key={`${card.cardHeading ?? 'stat'}-${idx}`}>
              {card.cardHeading?.trim() && (
                <p className="text-[28px] leading-[36px] font-bold tabular-nums text-ink">
                  {card.cardHeading.trim()}
                </p>
              )}
              {card.description?.trim() && (
                <h6 className="mt-2 text-[12px] leading-[18px] font-semibold uppercase tracking-[0.06em] text-muted">
                  {card.description.trim()}
                </h6>
              )}
              {card.content?.trim() && (
                <p className="mt-1 text-[12px] leading-[18px] text-muted">
                  {card.content.trim()}
                </p>
              )}
            </Card>
          ))}
        </div>
      )}
    </section>
  )
}
