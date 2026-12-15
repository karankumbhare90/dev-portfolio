import React from 'react'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { ICON_MAP } from '@/lib/icons'
import { isSafeUrl } from '@/lib/security'

export interface OpenSourceHighlightItem {
  label?: string | null
  title?: string | null
  linkLabel?: string | null
  url?: string | null
}

export interface OpenSourceProfileItem {
  icon?: string | null
  title?: string | null
  handle?: string | null
  buttonLabel?: string | null
  url?: string | null
}

export interface OpenSourceBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  highlights?: OpenSourceHighlightItem[] | null
  profiles?: OpenSourceProfileItem[] | null
}

export function OpenSourceBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  highlights,
  profiles,
}: OpenSourceBlockProps) {
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const validHighlights = (highlights ?? []).filter((h) => Boolean(h?.title?.trim()))
  const validProfiles = (profiles ?? []).filter((p) => Boolean(p?.title?.trim()))

  if (!sub && !title && !desc && validHighlights.length === 0 && validProfiles.length === 0) {
    return null
  }

  return (
    <section className="container-app py-8 md:py-12">
      {(sub || title || desc) && (
        <div className="mb-8 space-y-2">
          {sub && <Heading as="h6">{sub}</Heading>}
          {title && <Heading as={headingSize || 'h2'}>{title}</Heading>}
          {desc && <Text variant="description">{desc}</Text>}
        </div>
      )}

      {validHighlights.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {validHighlights.map((item, idx) => {
            const href = item.url?.trim() && isSafeUrl(item.url.trim()) ? item.url.trim() : null
            return (
              <Card key={`hl-${idx}`}>
                {item.label?.trim() && <Heading as="h6">{item.label.trim()}</Heading>}
                {item.title?.trim() && (
                  <Heading as="h3" className="mt-2 text-[16px] leading-[24px]">
                    {item.title.trim()}
                  </Heading>
                )}
                {item.linkLabel?.trim() &&
                  (href ? (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block font-mono text-[13px] font-medium text-accent hover:underline"
                    >
                      {item.linkLabel.trim()}
                    </a>
                  ) : (
                    <p className="mt-2 font-mono text-[13px] font-medium text-accent">
                      {item.linkLabel.trim()}
                    </p>
                  ))}
              </Card>
            )
          })}
        </div>
      )}

      {validProfiles.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {validProfiles.map((profile, idx) => {
            const IconComp = profile.icon ? ICON_MAP[profile.icon] : undefined
            const href =
              profile.url?.trim() && isSafeUrl(profile.url.trim()) ? profile.url.trim() : '#'
            return (
              <Card
                key={`prof-${idx}`}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex items-center gap-2 text-ink">
                    {IconComp && <IconComp size={20} strokeWidth={1.8} aria-hidden="true" />}
                    {profile.title?.trim() && (
                      <Heading as="h3" className="text-[16px] leading-[24px]">
                        {profile.title.trim()}
                      </Heading>
                    )}
                  </div>
                  {profile.handle?.trim() && (
                    <p className="mt-1 font-mono text-[13px] font-medium text-accent">
                      {profile.handle.trim()}
                    </p>
                  )}
                </div>

                {profile.buttonLabel?.trim() && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-background"
                  >
                    {profile.buttonLabel.trim()}
                  </a>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </section>
  )
}
