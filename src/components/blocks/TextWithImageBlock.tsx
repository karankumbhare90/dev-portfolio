import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2 } from 'lucide-react'
import { IntroText } from '@/components/IntroText'
import { IntroLinks, type IntroLinkItem } from '@/components/IntroLinks'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'
import { ICON_MAP } from '@/lib/icons'
import { resolvePickerUrl, type PickerLinkItem } from '@/lib/links'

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
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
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
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: TextWithImageProps) {
  if (hideComponent) return null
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
    <section
      id={sectionId?.trim() || undefined}
      className={`text-with-image ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
    >
      <div className="inner-wrap">
        <div className="container container-app">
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
          <IntroText
            subheading={sub}
            heading={title}
            headingSize={headingSize}
            description={desc}
            textAlign={textAlign}
          />

          {items.length > 0 && (
            <ul className="rich-text-content mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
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

          <IntroLinks links={validButtons as IntroLinkItem[]} textAlign={textAlign} />
        </div>
      </div>
        </div>
      </div>
    </section>
  )
}
