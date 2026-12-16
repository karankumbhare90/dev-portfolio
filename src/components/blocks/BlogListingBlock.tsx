import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { IntroText } from '@/components/IntroText'
import { IntroLinks, type IntroLinkItem } from '@/components/IntroLinks'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'

export interface BlogListingItem {
  id: string | number
  title: string
  slug: string
  excerpt?: string | null
  publishedDate?: string | null
  readTime?: string | null
  coverUrl?: string | null
  coverAlt?: string | null
}

export interface BlogListingBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  limit?: number | null
  buttons?: IntroLinkItem[] | null
  posts?: BlogListingItem[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function BlogListingBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  limit = 3,
  buttons,
  posts,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: BlogListingBlockProps) {
  if (hideComponent) return null

  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const maxItems = Math.max(1, limit || 3)
  const visiblePosts = (posts ?? []).slice(0, maxItems)

  if (!sub && !title && !desc && visiblePosts.length === 0) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`blog-listing ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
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

          {visiblePosts.length > 0 && (
            <div className="content-wrap grid grid-cols-1 gap-6 md:grid-cols-3">
              {visiblePosts.map((post) => {
                const formattedDate = post.publishedDate
                  ? new Date(post.publishedDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                    })
                  : ''

                return (
                  <Card
                    key={String(post.id || post.slug)}
                    hoverable
                    className="flex flex-col overflow-hidden !p-0"
                  >
                    {post.coverUrl && (
                      <Link href={`/blog/${post.slug}`} className="block aspect-video overflow-hidden">
                        <Image
                          src={post.coverUrl}
                          alt={post.coverAlt || post.title}
                          width={640}
                          height={360}
                          className="h-full w-full object-cover"
                        />
                      </Link>
                    )}
                    <div className="flex flex-1 flex-col justify-between p-5 text-left">
                      {(formattedDate || post.readTime) && (
                        <div className="flex items-center justify-between gap-2 text-xs text-muted">
                          <span>{formattedDate}</span>
                          {post.readTime && (
                            <span className="rounded-full border border-border bg-background px-2.5 py-0.5 text-[11px] font-medium text-muted">
                              {post.readTime}
                            </span>
                          )}
                        </div>
                      )}
                      <Heading as="h3" className="mt-3 text-[16px] leading-[24px]">
                        <Link href={`/blog/${post.slug}`} className="hover:text-accent">
                          {post.title}
                        </Link>
                      </Heading>
                      {post.excerpt && (
                        <Text variant="description" className="mt-2 line-clamp-3 text-sm">
                          {post.excerpt}
                        </Text>
                      )}

                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-4 inline-flex items-center text-xs font-semibold text-accent hover:underline"
                    >
                      Read Article →
                    </Link>
                    </div>
                  </Card>
                )
              })}
            </div>
          )}

          <IntroLinks links={buttons} textAlign={textAlign} />
        </div>
      </div>
    </section>
  )
}
