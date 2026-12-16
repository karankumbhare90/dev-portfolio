'use client'

import React, { useActionState, useEffect, useRef } from 'react'
import Script from 'next/script'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { FormField, Input, Textarea } from '@/components/ui/Input'
import { IntroText } from '@/components/IntroText'
import { getBackgroundColor, getCustomClass, getTextAlignment } from '@/lib/blockUtils'
import { isSafeUrl } from '@/lib/security'
import { submitContactForm, type ContactActionState } from '@/app/actions/contact'

export interface ContactSocialLink {
  label: string
  href: string
  openInNewTab?: boolean
}

export interface ContactInfoData {
  email?: string | null
  phone?: string | null
  location?: string | null
  mapIframeUrl?: string | null
}

export interface ContactUsBlockProps {
  subheading?: string | null
  heading?: string | null
  headingSize?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | null
  description?: string | null
  contactInfo?: ContactInfoData | null
  socialLinks?: ContactSocialLink[] | null
  backgroundColor?: string | null
  textAlign?: string | null
  hideComponent?: boolean | null
  customClass?: string | null
  sectionId?: string | null
}

const INITIAL_STATE: ContactActionState = {
  status: 'idle',
  message: '',
}

export function ContactUsBlock({
  subheading,
  heading,
  headingSize = 'h2',
  description,
  contactInfo,
  socialLinks,
  backgroundColor,
  textAlign,
  hideComponent,
  customClass,
  sectionId,
}: ContactUsBlockProps) {
  const [state, formAction, isPending] = useActionState(submitContactForm, INITIAL_STATE)
  const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim()
  const tokenInputRef = useRef<HTMLInputElement>(null)

  const refreshRecaptchaToken = () => {
    if (!recaptchaSiteKey) return
    const w = window as unknown as {
      grecaptcha?: { ready: (cb: () => void) => void; execute: (k: string, o: { action: string }) => Promise<string> }
    }
    if (!w.grecaptcha) return
    w.grecaptcha.ready(() => {
      w.grecaptcha?.execute(recaptchaSiteKey, { action: 'contact' }).then((token) => {
        if (tokenInputRef.current) tokenInputRef.current.value = token
      })
    })
  }

  useEffect(() => {
    refreshRecaptchaToken()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [recaptchaSiteKey, state.status])

  const sub = subheading?.trim()
  const title = heading?.trim()
  const desc = description?.trim()
  const email = contactInfo?.email?.trim()
  const phone = contactInfo?.phone?.trim()
  const location = contactInfo?.location?.trim()
  const rawMapUrl = contactInfo?.mapIframeUrl?.trim()
  const mapUrl = rawMapUrl && isSafeUrl(rawMapUrl) ? rawMapUrl : null
  const validSocials = (socialLinks ?? []).filter((s) => Boolean(s?.label?.trim()))

  if (hideComponent) return null

  return (
    <section
      id={sectionId?.trim() || undefined}
      className={`contact-us ${getBackgroundColor(backgroundColor)} ${getTextAlignment(textAlign)} ${getCustomClass(customClass)}`.trim()}
    >
      <div className="inner-wrap">
        <div className="container container-app">
          {recaptchaSiteKey && (
            <Script
              src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`}
              strategy="lazyOnload"
              onLoad={refreshRecaptchaToken}
            />
          )}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="w-full flex flex-col items-start justify-start gap-3">
              {(sub || title || desc) && (
                <IntroText
                  subheading={sub}
                  heading={title}
                  headingSize={headingSize}
                  description={desc}
                  textAlign={textAlign}
                />
              )}

          {(email || phone || location) && (
            <ul className="space-y-2.5 text-[14px]">
              {email && (
                <li className="flex items-center gap-2.5">
                  <Mail size={16} strokeWidth={1.8} className="shrink-0 text-accent" aria-hidden="true" />
                  <a href={`mailto:${email}`} className="font-medium text-accent hover:underline">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li className="flex items-center gap-2.5 text-foreground">
                  <Phone size={16} strokeWidth={1.8} className="shrink-0 text-muted" aria-hidden="true" />
                  <span>{phone}</span>
                </li>
              )}
              {location && (
                <li className="flex items-center gap-2.5 text-muted">
                  <MapPin size={16} strokeWidth={1.8} className="shrink-0 text-muted" aria-hidden="true" />
                  <span>{location}</span>
                </li>
              )}
            </ul>
          )}

          {validSocials.length > 0 && (
            <div className="flex flex-wrap items-center gap-4 text-[14px]">
              {validSocials.map((item) => (
                <a
                  key={`${item.label}-${item.href}`}
                  href={item.href}
                  target={item.openInNewTab !== false ? '_blank' : undefined}
                  rel={item.openInNewTab !== false ? 'noopener noreferrer' : undefined}
                  className="font-medium text-accent hover:underline"
                >
                  {item.label}
                </a>
              ))}
            </div>
          )}

          {mapUrl && (
            <div className="overflow-hidden rounded-xl border border-border bg-card w-full">
              <iframe
                src={mapUrl}
                title={location || 'Location map'}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-48 w-full border-0"
              />
            </div>
          )}
        </div>

        <div className="w-full">
          <Card>
            <form action={formAction} className="space-y-4" noValidate>
              <input ref={tokenInputRef} type="hidden" name="recaptchaToken" defaultValue="" />
              {state.status === 'success' && (
                <div
                  role="status"
                  className="rounded-lg border border-success-border bg-success-bg px-4 py-3 text-[14px] font-medium text-success"
                >
                  {state.message}
                </div>
              )}

              {state.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-lg border border-destructive-border bg-destructive-bg px-4 py-3 text-[14px] font-medium text-destructive"
                >
                  {state.message}
                </div>
              )}

              <FormField label="Name" htmlFor="contact-name" required error={state.fieldErrors?.name}>
                <Input
                  id="contact-name"
                  name="name"
                  placeholder="Your full name"
                  hasError={Boolean(state.fieldErrors?.name)}
                />
              </FormField>

              <FormField label="Email" htmlFor="contact-email" required error={state.fieldErrors?.email}>
                <Input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  hasError={Boolean(state.fieldErrors?.email)}
                />
              </FormField>

              <FormField
                label="Message"
                htmlFor="contact-message"
                required
                error={state.fieldErrors?.message}
              >
                <Textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about the role, team, or project..."
                  hasError={Boolean(state.fieldErrors?.message)}
                />
              </FormField>

              <Button type="submit" variant="primary" disabled={isPending}>
                {isPending ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </Card>
        </div>
      </div>
        </div>
      </div>
    </section>
  )
}
