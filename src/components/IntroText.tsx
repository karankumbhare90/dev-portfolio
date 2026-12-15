import React from 'react'

export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
export type TextAlign = 'left' | 'center' | 'right'

export interface IntroTextProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: HeadingTag | string | null
  description?: string | null
  textAlign?: TextAlign | string | null
  className?: string
}

const ALIGN_CLASSES: Record<TextAlign, string> = {
  left: 'text-left',
  center: 'text-center mx-auto',
  right: 'text-right ml-auto',
}

const HEADING_SIZE_CLASSES: Record<HeadingTag, string> = {
  h1: 'text-3xl sm:text-4xl lg:text-5xl',
  h2: 'text-2xl sm:text-3xl lg:text-4xl',
  h3: 'text-xl sm:text-2xl lg:text-3xl',
  h4: 'text-lg sm:text-xl',
  h5: 'text-base sm:text-lg',
  h6: 'text-sm sm:text-base',
}

export function IntroText({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  textAlign = 'left',
  className = '',
}: IntroTextProps) {
  if (!subheading && !heading && !description) return null

  const align: TextAlign =
    textAlign === 'center' || textAlign === 'right' ? textAlign : 'left'
  const Tag: HeadingTag =
    headingSize === 'h1' ||
    headingSize === 'h2' ||
    headingSize === 'h3' ||
    headingSize === 'h4' ||
    headingSize === 'h5' ||
    headingSize === 'h6'
      ? headingSize
      : 'h2'

  return (
    <div className={`max-w-3xl ${ALIGN_CLASSES[align]} ${className}`.trim()}>
      {subheading && (
        <p className="text-xs font-semibold uppercase tracking-wider text-accent">
          {subheading}
        </p>
      )}
      {heading && (
        <Tag
          className={`mt-2 font-bold tracking-tight text-ink ${HEADING_SIZE_CLASSES[Tag]}`}
        >
          {heading}
        </Tag>
      )}
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}
