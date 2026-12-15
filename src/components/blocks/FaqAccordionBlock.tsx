'use client'

import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Heading, Text } from '@/components/ui/Typography'

export interface FaqItem {
  question?: string | null
  answer?: string | null
}

export interface FaqAccordionBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  items?: FaqItem[] | null
}

export function FaqAccordionBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  items,
}: FaqAccordionBlockProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const validItems = (items ?? []).filter((i) => Boolean(i?.question?.trim()))

  if (!sub && !title && !desc && validItems.length === 0) return null

  return (
    <section className="container-app py-8 md:py-12">
      {(sub || title || desc) && (
        <div className="mb-8 space-y-2 text-center">
          {sub && <Heading as="h6">{sub}</Heading>}
          {title && <Heading as={headingSize || 'h2'}>{title}</Heading>}
          {desc && <Text variant="description">{desc}</Text>}
        </div>
      )}

      {validItems.length > 0 && (
        <div className="divide-y divide-border overflow-hidden max-w-5xl mx-auto rounded-xl border border-border bg-card">
          {validItems.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div key={`faq-${idx}`}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold text-ink transition-colors hover:bg-background"
                >
                  <span>{item.question?.trim()}</span>
                  <ChevronDown
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={`shrink-0 text-muted transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && item.answer?.trim() && (
                  <div className="px-5 pb-4 text-[14px] leading-[22px] text-muted">
                    {item.answer.trim()}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
