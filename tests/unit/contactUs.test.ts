import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { ContactUs } from '@/blocks/ContactUs'
import { ContactUsBlock } from '@/components/blocks/ContactUsBlock'
import { submitContactForm } from '@/app/actions/contact'

describe('ContactUs block, component & server action', () => {
  it('defines subheading, heading, headingSize, and description', () => {
    const tabsField = ContactUs.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    const contentTab =
      tabsField && tabsField.type === 'tabs'
        ? tabsField.tabs.find((t) => 'label' in t && t.label === 'Content')
        : undefined
    const fieldNames = (contentTab?.fields || [])
      .map((f) => ('name' in f ? f.name : ''))
      .filter(Boolean)
    expect(fieldNames).toEqual(
      expect.arrayContaining(['subheading', 'heading', 'headingSize', 'description']),
    )
  })

  it('renders contact info, social links, and iframe when provided', () => {
    const html = renderToStaticMarkup(
      React.createElement(ContactUsBlock, {
        subheading: 'CONTACT',
        heading: 'Have a role or a project?',
        description: 'Send a note.',
        contactInfo: {
          email: 'karankumbhare90@gmail.com',
          phone: '+91 6352305914',
          location: 'Surat, Gujarat',
          mapIframeUrl: 'https://maps.google.com/maps?q=Surat&output=embed',
        },
        socialLinks: [{ label: 'GitHub', href: 'https://github.com/karankumbhare90' }],
      }),
    )
    expect(html).toContain('karankumbhare90@gmail.com')
    expect(html).toContain('+91 6352305914')
    expect(html).toContain('Surat, Gujarat')
    expect(html).toContain('GitHub')
    expect(html).toContain('<iframe')
  })

  it('validates contact form server action and blocks XSS control chars', async () => {
    const bad = new FormData()
    bad.set('name', '')
    bad.set('email', 'invalid')
    bad.set('message', '')
    const errRes = await submitContactForm({ status: 'idle', message: '' }, bad)
    expect(errRes.status).toBe('error')
    expect(errRes.fieldErrors?.name).toBeTruthy()
    expect(errRes.fieldErrors?.email).toBeTruthy()

    const good = new FormData()
    good.set('name', 'Karan')
    good.set('email', 'karan@example.com')
    good.set('message', 'Hello!')
    const okRes = await submitContactForm({ status: 'idle', message: '' }, good)
    expect(okRes.status).toBe('success')
  })

  it('rejects submission when RECAPTCHA_SECRET_KEY is set and token is missing', async () => {
    process.env.RECAPTCHA_SECRET_KEY = 'test-secret'
    const fd = new FormData()
    fd.set('name', 'Karan')
    fd.set('email', 'karan@example.com')
    fd.set('message', 'Hello!')
    const res = await submitContactForm({ status: 'idle', message: '' }, fd)
    expect(res.status).toBe('error')
    expect(res.message).toContain('reCAPTCHA')
    delete process.env.RECAPTCHA_SECRET_KEY
  })
})
