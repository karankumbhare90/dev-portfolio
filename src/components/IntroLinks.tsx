import React from 'react'
import Link from 'next/link'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/links'
import type { TextAlign } from '@/components/IntroText'

export interface IntroLinkItem extends PickerLinkItem {
  buttonStyle?: 'primary' | 'secondary' | 'ghost' | string | null
}

export interface IntroLinksProps {
  links?: IntroLinkItem[] | null
  textAlign?: TextAlign | string | null
  className?: string
}

const BUTTON_STYLE_CLASSES: Record<string, string> = {
  primary:
    'inline-flex items-center rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90',
  secondary:
    'inline-flex items-center rounded-lg border border-border bg-card px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink/30',
  ghost:
    'inline-flex items-center rounded-lg px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-card',
}

const ALIGN_JUSTIFY: Record<TextAlign, string> = {
  left: 'justify-start',
  center: 'justify-center',
  right: 'justify-end',
}

export function IntroLinks({
  links,
  textAlign = 'left',
  className = '',
}: IntroLinksProps) {
  const validLinks = Array.isArray(links)
    ? links.filter((item) => item?.label && resolvePickerUrl(item) !== '#')
    : []

  if (validLinks.length === 0) return null

  const align: TextAlign =
    textAlign === 'center' || textAlign === 'right' ? textAlign : 'left'

  return (
    <div className={`mt-6 flex flex-wrap items-center gap-3 ${ALIGN_JUSTIFY[align]} ${className}`.trim()}>
      {validLinks.map((item, idx) => {
        const href = resolvePickerUrl(item)
        const styleKey =
          item.buttonStyle === 'secondary' || item.buttonStyle === 'ghost'
            ? item.buttonStyle
            : item.buttonStyle === 'primary'
              ? 'primary'
              : idx === 0
                ? 'primary'
                : 'secondary'
        const target = item.openInNewTab ? '_blank' : undefined
        const rel = item.openInNewTab ? 'noopener noreferrer' : undefined

        return (
          <Link
            key={`${href}-${idx}`}
            href={href}
            target={target}
            rel={rel}
            title={item.linkTitle || undefined}
            className={BUTTON_STYLE_CLASSES[styleKey]}
          >
            {item.label}
          </Link>
        )
      })}
    </div>
  )
}
