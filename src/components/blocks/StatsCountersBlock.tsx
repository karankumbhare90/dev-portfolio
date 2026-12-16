import React from 'react'
import { Card } from '@/components/ui/Card'
import { IntroText } from '@/components/IntroText'
import { IntroLinks, type IntroLinkItem } from '@/components/IntroLinks'
import { Text } from '@/components/ui/Typography'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'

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
  buttons?: IntroLinkItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function StatsCountersBlock({
  heading,
  headingSize = 'h2',
  subheading,
  description,
  contentText,
  cards,
  buttons,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: StatsCountersProps) {
  if (hideComponent) return null
  const title = heading?.trim()
  const sub = subheading?.trim()
  const desc = description?.trim()
  const body = contentText?.trim()
  const validCards = (cards ?? []).filter(
    (c) => Boolean(c?.cardHeading?.trim() || c?.description?.trim() || c?.content?.trim()),
  )

  if (!title && !sub && !desc && !body && validCards.length === 0) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`stats-counter ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
    >
      <div className="inner-wrap">
        <div className="container container-app">
          {(title || sub || desc || body) && (
            <div className="mb-0">
              <IntroText
                subheading={sub}
                heading={title}
                headingSize={headingSize}
                description={desc}
                textAlign={textAlign}
              />
              {body && <Text variant="body" className="mt-2">{body}</Text>}
            </div>
          )}

          {validCards.length > 0 && (
            <div className="content-wrap grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
          <IntroLinks links={buttons} textAlign={textAlign} />
        </div>
      </div>
    </section>
  )
}
