import React from 'react'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { IntroText } from '@/components/IntroText'
import { IntroLinks, type IntroLinkItem } from '@/components/IntroLinks'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'

export interface TextBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: string | null
  description?: string | null
  content?: unknown
  buttons?: IntroLinkItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function TextBlock({
  subheading,
  heading,
  headingSize,
  description,
  content,
  buttons,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: TextBlockProps) {
  if (hideComponent) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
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
          {Boolean(content) && (
            <div className="rich-text-content content-wrap">
              <RichText
                data={content as Parameters<typeof RichText>[0]['data']}
                converters={({ defaultConverters }) => ({
                  ...defaultConverters,
                  paragraph: (args) => {
                    const children = args.node?.children
                    const hasContent =
                      Array.isArray(children) &&
                      children.some((child: { type?: string; text?: string }) =>
                        child.type === 'text' ? Boolean(child.text?.trim()) : child.type !== 'linebreak',
                      )
                    if (!hasContent) return null
                    return typeof defaultConverters.paragraph === 'function'
                      ? defaultConverters.paragraph(args)
                      : <p>{args.nodesToJSX({ nodes: children })}</p>
                  },
                  blocks: {
                    quoteCard: ({
                      node,
                    }: {
                      node: { fields?: { label?: string; quote?: string; author?: string } }
                    }) => {
                      const label = node.fields?.label?.trim()
                      const quote = node.fields?.quote?.trim()
                      const author = node.fields?.author?.trim()
                      if (!quote) return null
                      return (
                        <div className="rounded-xl border border-border bg-card p-6 shadow-sm sm:p-8">
                          {label && (
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                              {label}
                            </p>
                          )}
                          <blockquote className="mt-2 text-base leading-relaxed font-normal text-ink sm:text-lg">
                            {quote}
                          </blockquote>
                          {author && <p className="mt-3 text-xs text-muted mb-0">{author}</p>}
                        </div>
                      )
                    },
                  },
                })}
              />
            </div>
          )}
          <IntroLinks links={buttons} textAlign={textAlign} />
        </div>
      </div>
    </section>
  )
}
