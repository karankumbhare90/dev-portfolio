import React from 'react'
import Link from 'next/link'
import { Heading, Text } from '@/components/ui/Typography'
import { ICON_MAP } from '@/lib/icons'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/links'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'

export interface CtaButtonItem extends PickerLinkItem {
  buttonStyle?: 'primary' | 'secondary' | 'ghost' | null
  buttonIcon?: string | null
  buttonIconPosition?: 'left' | 'right' | null
}

export interface CtaBannerBlockProps {
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  textAlign?: 'left' | 'center' | 'right' | null
  buttons?: CtaButtonItem[] | null
  backgroundColor?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

export function CtaBannerBlock({
  heading,
  headingSize = 'h2',
  description,
  textAlign = 'left',
  buttons,
  backgroundColor,
  hideComponent,
  customClass,
  sectionId,
}: CtaBannerBlockProps) {
  if (hideComponent) return null
  const title = heading?.trim()
  const desc = description?.trim()
  const validButtons = (buttons ?? []).filter((b) => Boolean(b?.label?.trim())).slice(0, 2)

  if (!title && !desc && validButtons.length === 0) return null

  const isSoftCard = textAlign === 'center' || textAlign === 'right'
  const alignClass = textAlign === 'right' ? 'text-right items-end' : 'text-center items-center'
  const btnJustifyClass = textAlign === 'right' ? 'justify-end' : 'justify-center'

  if (isSoftCard) {
    return (
      <section
        id={sectionId?.trim() || undefined}
        className={`cta-banner ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
      >
        <div className="inner-wrap">
          <div className="container container-app">
            <div className={`flex flex-col rounded-xl border border-border bg-accent-soft p-6 md:p-10 ${alignClass}`}>
          {title && <Heading as={headingSize || 'h2'}>{title}</Heading>}
          {desc && (
            <Text variant="description" className="mt-2 max-w-2xl">
              {desc}
            </Text>
          )}
          {validButtons.length > 0 && (
            <div className={`mt-6 flex flex-wrap items-center gap-3 ${btnJustifyClass}`}>
              {validButtons.map((btn) => {
                const href = resolvePickerUrl(btn)
                const BtnIcon = btn.buttonIcon ? ICON_MAP[btn.buttonIcon] : undefined
                const iconPos = btn.buttonIconPosition || 'left'
                const styleClass =
                  btn.buttonStyle === 'secondary'
                    ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-background'
                    : btn.buttonStyle === 'ghost'
                      ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-[14px] font-medium text-ink transition-colors hover:bg-navy-50'
                      : 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[14px] font-semibold text-white transition-colors hover:bg-accent-hover'
                return (
                  <Link
                    key={`${btn.label}-${href}`}
                    href={href}
                    target={btn.openInNewTab ? '_blank' : undefined}
                    rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                    className={styleClass}
                  >
                    {BtnIcon && iconPos === 'left' && (
                      <BtnIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                    )}
                    {btn.label}
                    {BtnIcon && iconPos === 'right' && (
                      <BtnIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                    )}
                  </Link>
                )
              })}
            </div>
          )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`cta-banner ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
    >
      <div className="inner-wrap">
        <div className="container container-app">
          <div className="flex flex-col justify-between gap-6 rounded-xl bg-navy p-6 md:flex-row md:items-center md:p-10">
        <div>
          {title && (
            <Heading as={headingSize || 'h2'} className="text-white">
              {title}
            </Heading>
          )}
          {desc && <p className="mt-2 max-w-2xl text-[14px] leading-[22px] text-navy-200">{desc}</p>}
        </div>
        {validButtons.length > 0 && (
          <div className="flex shrink-0 flex-wrap items-center gap-3">
            {validButtons.map((btn) => {
              const href = resolvePickerUrl(btn)
              const BtnIcon = btn.buttonIcon ? ICON_MAP[btn.buttonIcon] : undefined
              const iconPos = btn.buttonIconPosition || 'left'
              const styleClass =
                btn.buttonStyle === 'secondary'
                  ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-navy-200 bg-transparent px-4 text-[14px] font-semibold text-white transition-colors hover:bg-navy-hover'
                  : btn.buttonStyle === 'ghost'
                    ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-[14px] font-medium text-white transition-colors hover:bg-navy-hover'
                    : 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[14px] font-semibold text-white transition-colors hover:bg-accent-hover'
              return (
                <Link
                  key={`${btn.label}-${href}`}
                  href={href}
                  target={btn.openInNewTab ? '_blank' : undefined}
                  rel={btn.openInNewTab ? 'noopener noreferrer' : undefined}
                  className={styleClass}
                >
                  {BtnIcon && iconPos === 'left' && (
                    <BtnIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {btn.label}
                  {BtnIcon && iconPos === 'right' && (
                    <BtnIcon size={16} strokeWidth={1.8} aria-hidden="true" />
                  )}
                </Link>
              )
            })}
          </div>
        )}
          </div>
        </div>
      </div>
    </section>
  )
}
