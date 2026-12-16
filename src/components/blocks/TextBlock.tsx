import React from 'react'
import { IntroText } from '@/components/IntroText'
import { IntroLinks, type IntroLinkItem } from '@/components/IntroLinks'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'

export interface TextBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: string | null
  description?: string | null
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
        <div className="container-app mx-auto px-5">
          <IntroText
            subheading={subheading}
            heading={heading}
            headingSize={headingSize}
            description={description}
            textAlign={textAlign}
          />
          <IntroLinks links={buttons} textAlign={textAlign} />
        </div>
      </div>
    </section>
  )
}
