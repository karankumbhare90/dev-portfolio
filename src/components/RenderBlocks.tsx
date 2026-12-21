import React from 'react'
import { HeroBannerBlock, type HeroButtonItem, type HeroTechItem } from '@/components/blocks/HeroBannerBlock'
import { StatsCountersBlock, type StatsCardItem } from '@/components/blocks/StatsCountersBlock'
import { TextWithImageBlock } from '@/components/blocks/TextWithImageBlock'
import { ServicesGridBlock, type ServiceCardItem } from '@/components/blocks/ServicesGridBlock'
import {
  ToolsTechnologyBlock,
  type ToolsCategoryCardItem,
} from '@/components/blocks/ToolsTechnologyBlock'
import {
  TimelineBlock,
  type AchievementItem,
  type TimelineEntry,
} from '@/components/blocks/TimelineBlock'
import { HowItWorksBlock, type ProcessStepItem } from '@/components/blocks/HowItWorksBlock'
import {
  OpenSourceBlock,
  type OpenSourceHighlightItem,
  type OpenSourceProfileItem,
} from '@/components/blocks/OpenSourceBlock'
import { FaqAccordionBlock, type FaqItem } from '@/components/blocks/FaqAccordionBlock'
import { CtaBannerBlock } from '@/components/blocks/CtaBannerBlock'
import {
  ContactUsBlock,
  type ContactInfoData,
  type ContactSocialLink,
} from '@/components/blocks/ContactUsBlock'
import {
  ProjectListingBlock,
  type ProjectListingItem,
} from '@/components/blocks/ProjectListingBlock'
import { TextBlock } from '@/components/blocks/TextBlock'
import { BlogListingBlock, type BlogListingItem } from '@/components/blocks/BlogListingBlock'
import { ScrollReveal } from '@/components/ScrollReveal'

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

function extractListItems(richText: unknown): string[] {
  if (!richText || typeof richText !== 'object') return []
  const root = (richText as { root?: LexicalNode & { type?: string } }).root
  if (!root?.children) return []

  const items: string[] = []
  const walk = (nodes: (LexicalNode & { type?: string })[]) => {
    for (const node of nodes) {
      if (node.type === 'listitem' && Array.isArray(node.children)) {
        const text = node.children
          .map((c) => (typeof c.text === 'string' ? c.text : ''))
          .join('')
          .trim()
        if (text) items.push(text)
      } else if (Array.isArray(node.children)) {
        walk(node.children)
      }
    }
  }
  walk(root.children)
  return items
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
  cards?: StatsCardItem[] | ServiceCardItem[] | null
  image?: { url?: string | null; alt?: string | null } | number | null
  imagePosition?: 'left' | 'right' | null
  experienceTitle?: string | null
  experienceItems?: TimelineEntry[] | null
  educationTitle?: string | null
  educationItems?: TimelineEntry[] | null
  achievements?: AchievementItem[] | null
  steps?: ProcessStepItem[] | null
  highlights?: OpenSourceHighlightItem[] | null
  profiles?: OpenSourceProfileItem[] | null
  items?: FaqItem[] | null
  textAlign?: 'left' | 'center' | 'right' | null
  backgroundColor?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
  limit?: number | null
}

export function RenderBlocks({
  blocks,
  contactInfo,
  socialLinks,
  projects,
  blogPosts,
}: {
  blocks?: PageBlock[] | null
  contactInfo?: ContactInfoData | null
  socialLinks?: ContactSocialLink[] | null
  projects?: ProjectListingItem[] | null
  blogPosts?: BlogListingItem[] | null
}) {
  if (!blocks || blocks.length === 0) return null

  return (
    <>
      {blocks.map((block, index) => {
        const key = block.id || `${block.blockType}-${index}`
        const content = (() => {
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
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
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
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'textWithImage') {
          const imgObj =
            typeof block.image === 'object' && block.image !== null ? block.image : null
          return (
            <TextWithImageBlock
              key={key}
              imageUrl={imgObj?.url}
              imageAlt={imgObj?.alt}
              imagePosition={block.imagePosition}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              checklistItems={extractListItems(block.content)}
              buttons={block.buttons}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'servicesGrid') {
          return (
            <ServicesGridBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              cards={block.cards as ServiceCardItem[] | null}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'toolsTechnology') {
          return (
            <ToolsTechnologyBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              cards={block.cards as unknown as ToolsCategoryCardItem[] | null}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'timeline') {
          return (
            <TimelineBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              experienceTitle={block.experienceTitle}
              experienceItems={block.experienceItems}
              educationTitle={block.educationTitle}
              educationItems={block.educationItems}
              achievements={block.achievements}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'howItWorks') {
          return (
            <HowItWorksBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              steps={block.steps}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'openSource') {
          return (
            <OpenSourceBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              highlights={block.highlights}
              profiles={block.profiles}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'faqAccordion') {
          return (
            <FaqAccordionBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              items={block.items}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'ctaBanner') {
          return (
            <CtaBannerBlock
              key={key}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              textAlign={block.textAlign}
              buttons={block.buttons}
              backgroundColor={block.backgroundColor}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'contactUs') {
          return (
            <ContactUsBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              contactInfo={contactInfo}
              socialLinks={socialLinks}
              backgroundColor={block.backgroundColor}
              textAlign={block.textAlign}
              hideComponent={block.hideComponent}
              customClass={block.customClass}
              sectionId={block.sectionId}
            />
          )
        }
        if (block.blockType === 'text') {
          return (
            <TextBlock
              key={block.id || index}
              {...(block as unknown as React.ComponentProps<typeof TextBlock>)}
            />
          )
        }

        if (block.blockType === 'blogListing') {
          return (
            <BlogListingBlock
              key={block.id || index}
              {...(block as unknown as React.ComponentProps<typeof BlogListingBlock>)}
              posts={blogPosts}
            />
          )
        }

        if (block.blockType === 'projectListing') {
          return (
            <ProjectListingBlock
              key={key}
              subheading={block.subheading}
              heading={block.heading}
              headingSize={block.headingSize}
              description={
                typeof block.description === 'string'
                  ? block.description
                  : extractPlainText(block.description)
              }
              limit={block.limit}
              buttons={block.buttons}
              projects={projects}
            />
          )
        }
        return null
        })()
        return content ? (
          <ScrollReveal key={key} immediate={index === 0}>
            {content}
          </ScrollReveal>
        ) : null
      })}
    </>
  )
}
