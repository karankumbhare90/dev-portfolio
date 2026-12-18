import React from 'react'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { IntroText } from '@/components/IntroText'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'
import { ICON_MAP } from '@/lib/icons'

export interface ToolPillItem {
  id?: string | null
  icon?: string | null
  label: string
}

export interface ToolsCategoryCardItem {
  id?: string | null
  icon?: string | null
  heading: string
  tools?: ToolPillItem[] | null
  proficiency?: string | null
}

export interface ToolsTechnologyBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  cards?: ToolsCategoryCardItem[] | null
  backgroundColor?: string | null
  textAlign?: 'left' | 'center' | 'right' | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function ToolsTechnologyBlock({
  subheading,
  heading,
  headingSize,
  description,
  cards,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: ToolsTechnologyBlockProps) {
  if (hideComponent) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`tools-technology ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
    >
      <div className="inner-wrap">
        <div className="container-app">
          <IntroText
            subheading={subheading}
            heading={heading}
            headingSize={headingSize}
            description={description}
            textAlign={textAlign}
          />

          {cards && cards.length > 0 && (
            <div className="content-wrap grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {cards.map((card, idx) => {
                const CardIcon = card.icon ? ICON_MAP[card.icon] : null
                return (
                  <Card
                    key={card.id || idx}
                    className="flex flex-col justify-between p-6 transition-colors hover:border-accent/60"
                  >
                    <div>
                      <div className="flex items-center gap-2.5">
                        {CardIcon && (
                          <CardIcon
                            className="h-5 w-5 shrink-0 text-ink"
                            aria-hidden="true"
                          />
                        )}
                        <Heading as="h3" className="text-base font-semibold text-ink">
                          {card.heading}
                        </Heading>
                      </div>

                      {card.tools && card.tools.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {card.tools.map((tool, tIdx) => {
                            const ToolIcon = tool.icon ? ICON_MAP[tool.icon] : null
                            return (
                              <span
                                key={tool.id || tIdx}
                                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-transparent px-3 py-1.5 font-mono text-xs font-medium text-ink"
                              >
                                {ToolIcon && (
                                  <ToolIcon
                                    className="h-3.5 w-3.5 shrink-0 text-muted"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{tool.label}</span>
                              </span>
                            )
                          })}
                        </div>
                      )}
                    </div>

                    {card.proficiency && (
                      <Text className="mt-6 mb-0 text-xs font-medium text-muted">
                        {card.proficiency}
                      </Text>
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
