import React from 'react'
import { HeroBannerBlock, type HeroButtonItem, type HeroTechItem } from '@/components/blocks/HeroBannerBlock'
import { StatsCountersBlock, type StatsCardItem } from '@/components/blocks/StatsCountersBlock'

interface LexicalNode {
  text?: string
  children?: LexicalNode[]
}

function extractPlainText(richText: unknown): string | null {
  if (!richText || typeof richText !== 'object') return null
  const root = (richText as { root?: LexicalNode }).root
  if (!root?.children) return null

  const collect = (nodes: LexicalNode[]): string =>
    nodes
      .map((node) => {
        if (typeof node.text === 'string') return node.text
        if (Array.isArray(node.children)) return collect(node.children)
        return ''
      })
      .join(' ')

  const text = collect(root.children).replace(/\s+/g, ' ').trim()
  return text || null
}

export interface PageBlock {
  id?: string | null
  blockType: string
  availabilityBadge?: string | null
  label?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: unknown
  buttons?: HeroButtonItem[] | null
  fileTitle?: string | null
  fileBadge?: string | null
  fileCode?: string | null
  technologies?: HeroTechItem[] | null
  subheading?: string | null
  content?: unknown
  cards?: StatsCardItem[] | null
}

export function RenderBlocks({ blocks }: { blocks?: PageBlock[] | null }) {
  if (!blocks || blocks.length === 0) return null

  return (
    <>
      {blocks.map((block, index) => {
        const key = block.id || `${block.blockType}-${index}`
        if (block.blockType === 'heroBanner') {
          return (
            <HeroBannerBlock
              key={key}
              availabilityBadge={block.availabilityBadge}
              label={block.label}
              heading={block.heading}
              headingSize={block.headingSize}
              descriptionText={extractPlainText(block.description)}
              buttons={block.buttons}
              fileTitle={block.fileTitle}
              fileBadge={block.fileBadge}
              fileCode={block.fileCode}
              technologies={block.technologies}
            />
          )
        }
        if (block.blockType === 'statsCounters') {
          return (
            <StatsCountersBlock
              key={key}
              heading={block.heading}
              headingSize={block.headingSize}
              subheading={block.subheading}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              contentText={extractPlainText(block.content)}
              cards={block.cards}
            />
          )
        }
        return null
      })}
    </>
  )
}
