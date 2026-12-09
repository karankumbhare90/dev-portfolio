import React from 'react'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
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
}

export function ServicesGridBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  cards,
}: ServicesGridProps) {
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const validCards = (cards ?? []).filter(
    (c) => Boolean(c?.heading?.trim() || c?.description?.trim()),
  )

  if (!sub && !title && !desc && validCards.length === 0) return null

  return (
    <section className="container-app py-8 md:py-12 pt-0!">
      {(sub || title || desc) && (
        <div className="mb-8 space-y-2">
          {sub && <Heading as="h6">{sub}</Heading>}
          {title && <Heading as={headingSize || 'h2'}>{title}</Heading>}
          {desc && <Text variant="description">{desc}</Text>}
        </div>
      )}

      {validCards.length > 0 && (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
    </section>
  )
}
