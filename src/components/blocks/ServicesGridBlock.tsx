import React from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { IntroText } from '@/components/IntroText'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'
import { ICON_MAP } from '@/lib/icons'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/siteData'

export interface ServiceCardItem {
  icon?: string | null
  heading?: string | null
  description?: string | null
  link?: PickerLinkItem[] | null
}

export interface ServicesGridProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  cards?: ServiceCardItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function ServicesGridBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  cards,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: ServicesGridProps) {
  if (hideComponent) return null
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const validCards = (cards ?? []).filter(
    (c) => Boolean(c?.heading?.trim() || c?.description?.trim()),
  )

  if (!sub && !title && !desc && validCards.length === 0) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`services-grid ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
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

      {validCards.length > 0 && (
        <div className="content-wrap grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {validCards.map((card, idx) => {
            const IconComp = card.icon ? ICON_MAP[card.icon] : undefined
            return (
              <Card key={`${card.heading ?? 'service'}-${idx}`}>
                {IconComp && (
                  <div className="mb-3 text-ink">
                    <IconComp size={24} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                )}
                {card.heading?.trim() && (
                  <Heading as="h3" className="text-[16px] leading-[24px]">
                    {card.heading.trim()}
                  </Heading>
                )}
                {card.description?.trim() && (
                  <Text variant="description" className="mt-2">
                    {card.description.trim()}
                  </Text>
                )}
                {card.link?.[0]?.label?.trim() && (
                  <Link
                    href={resolvePickerUrl(card.link[0])}
                    target={card.link[0].openInNewTab ? '_blank' : undefined}
                    rel={card.link[0].openInNewTab ? 'noopener noreferrer' : undefined}
                    className="mt-3 inline-block text-[14px] font-medium text-accent underline"
                  >
                    {card.link[0].label.trim()}
                  </Link>
                )}
              </Card>
            )
          })}
        </div>
      )}
        </div>
      </div>
    </section>
  )
}
