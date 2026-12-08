import React from 'react'

type HeadingLevel = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'

const HEADING_STYLES: Record<HeadingLevel, string> = {
  h1: 'text-[28px] leading-[36px] font-bold tracking-[-0.02em] text-ink',
  h2: 'text-[20px] leading-[28px] font-semibold tracking-[-0.01em] text-ink md:text-[22px] md:leading-[30px]',
  h3: 'text-[18px] leading-[26px] font-semibold text-ink',
  h4: 'text-[16px] leading-[24px] font-semibold text-ink',
  h5: 'text-[14px] leading-[22px] font-semibold text-ink',
  h6: 'text-[12px] leading-[18px] font-semibold uppercase tracking-[0.06em] text-muted',
}

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingLevel
  hero?: boolean
}

export function Heading({
  as = 'h2',
  hero = false,
  className = '',
  children,
  ...props
}: HeadingProps) {
  const Tag = as
  const heroStyle =
    hero && as === 'h1'
      ? 'text-[32px] leading-[40px] font-bold tracking-[-0.02em] text-ink md:text-[44px] md:leading-[52px]'
      : HEADING_STYLES[as]

  return (
    <Tag className={`${heroStyle} ${className}`.trim()} {...props}>
      {children}
    </Tag>
  )
}

type TextVariant = 'bodyLarge' | 'body' | 'description' | 'bodySmall' | 'caption' | 'mono'

const TEXT_STYLES: Record<TextVariant, string> = {
  bodyLarge: 'text-[16px] leading-[26px] font-normal text-foreground',
  body: 'text-[14px] leading-[22px] font-normal text-foreground',
  description: 'text-[14px] leading-[22px] font-normal text-muted',
  bodySmall: 'text-[13px] leading-[20px] font-normal text-foreground',
  caption: 'text-[12px] leading-[18px] font-normal text-muted',
  mono: 'font-mono text-[13px] leading-[20px] font-medium text-ink',
}

export interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: TextVariant
}

export function Text({ variant = 'body', className = '', children, ...props }: TextProps) {
  return (
    <p className={`${TEXT_STYLES[variant]} ${className}`.trim()} {...props}>
      {children}
    </p>
  )
}
