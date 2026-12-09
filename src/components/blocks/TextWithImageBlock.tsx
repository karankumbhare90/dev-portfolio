import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { Heading, Text } from '@/components/ui/Typography'
import { ICON_MAP } from '@/lib/icons'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/siteData'

export interface TextWithImageButton extends PickerLinkItem {
  buttonStyle?: 'primary' | 'secondary' | 'ghost' | null
  buttonIcon?: string | null
  buttonIconPosition?: 'left' | 'right' | null
}

export interface TextWithImageProps {
  imageUrl?: string | null
  imageAlt?: string | null
  imagePosition?: 'left' | 'right' | null
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  checklistItems?: string[] | null
  buttons?: TextWithImageButton[] | null
}

export function TextWithImageBlock({
  imageUrl,
  imageAlt,
  imagePosition = 'left',
  subheading,
  heading,
  headingSize = 'h2',
  description,
  checklistItems,
  buttons,
}: TextWithImageProps) {
  const img = imageUrl?.trim()
  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const items = (checklistItems ?? []).map((i) => i.trim()).filter(Boolean)
  const validButtons = (buttons ?? []).filter((b) => Boolean(b?.label?.trim())).slice(0, 2)

  if (!img && !sub && !title && !desc && items.length === 0 && validButtons.length === 0) {
    return null
  }

  return (
    <section className="container-app py-8 md:py-12 pt-0!" id="about">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {img && (
          <div className={`lg:col-span-5 ${imagePosition === 'right' ? 'lg:order-2' : ''}`.trim()}>
            <div className="overflow-hidden rounded-xl border border-border bg-card">
              <Image
                src={img}
                alt={imageAlt?.trim() || title || 'About image'}
                width={600}
                height={420}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        )}

        <div className={`${img ? 'lg:col-span-7' : 'lg:col-span-12'} ${img && imagePosition === 'right' ? 'lg:order-1' : ''}`.trim()}>
          {sub && <Heading as="h6">{sub}</Heading>}
          {title && (
            <Heading as={headingSize || 'h2'} className="mt-2">
              {title}
            </Heading>
          )}
          {desc && (
            <Text variant="description" className="mt-3">
              {desc}
            </Text>
          )}

          {items.length > 0 && (
            <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {items.map((item, idx) => (
                <li key={`${item}-${idx}`} className="flex items-start gap-2 text-[14px] text-foreground">
                  <CheckCircle2
                    size={16}
                    strokeWidth={1.8}
                    className="mt-0.5 shrink-0 text-success"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          {validButtons.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {validButtons.map((btn) => {
                const href = resolvePickerUrl(btn)
                const styleClass =
                  btn.buttonStyle === 'secondary'
                    ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 text-[14px] font-semibold text-ink transition-colors hover:bg-background'
                    : btn.buttonStyle === 'ghost'
                      ? 'inline-flex h-10 items-center justify-center gap-2 rounded-lg px-3 text-[14px] font-medium text-ink transition-colors hover:bg-navy-50'
                      : 'inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent px-4 text-[14px] font-semibold text-white transition-colors hover:bg-accent-hover'
                const BtnIcon = btn.buttonIcon ? ICON_MAP[btn.buttonIcon] : undefined
                const iconPos = btn.buttonIconPosition || 'left'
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
    </section>
  )
}
