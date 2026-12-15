'use server'

import nodemailer from 'nodemailer'
import { escapeHtml, sanitizeText } from '@/lib/security'

export interface ContactActionState {
  status: 'idle' | 'success' | 'error'
  message: string
  fieldErrors?: {
    name?: string
    email?: string
    message?: string
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const name = sanitizeText(String(formData.get('name') ?? ''), 120)
  const email = sanitizeText(String(formData.get('email') ?? ''), 160)
  const message = sanitizeText(String(formData.get('message') ?? ''), 2000)

  const fieldErrors: ContactActionState['fieldErrors'] = {}
  if (!name) fieldErrors.name = 'Name is required.'
  if (!email || !EMAIL_REGEX.test(email)) fieldErrors.email = 'Please enter a valid email.'
  if (!message) fieldErrors.message = 'Message is required.'

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: 'error',
      message: 'Please fix the highlighted fields and try again.',
      fieldErrors,
    }
  }

  const host = process.env.SMTP_HOST?.trim()
  const port = Number(process.env.SMTP_PORT || 465)
  const user = process.env.SMTP_USER?.trim()
  const pass = process.env.SMTP_PASS?.trim()
  const to = process.env.CONTACT_TO_EMAIL?.trim() || user

  if (host && user && pass && to) {
    try {
      const transporter = nodemailer.createTransport({
        host,
        port,
        secure: port === 465,
        auth: { user, pass },
      })

      const safeName = escapeHtml(name)
      const safeEmail = escapeHtml(email)
      const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')

      await transporter.sendMail({
        from: `"Portfolio Contact" <${user}>`,
        to,
        replyTo: email,
        subject: `New Portfolio Inquiry from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `
          <div style="background-color:#FAF8F5;padding:32px 16px;font-family:Inter,Arial,sans-serif;color:#1E293B;">
            <div style="max-width:560px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E0D8;border-radius:12px;overflow:hidden;">
              <div style="background-color:#0F1B2D;padding:20px 24px;">
                <span style="font-size:20px;font-weight:700;color:#FFFFFF;letter-spacing:-0.02em;">Karan<span style="color:#FF5A1F;">.</span></span>
                <p style="margin:4px 0 0;font-size:12px;color:#B9C9DE;text-transform:uppercase;letter-spacing:0.06em;">New Portfolio Inquiry</p>
              </div>
              <div style="padding:24px;">
                <p style="margin:0 0 4px;font-size:12px;font-weight:600;color:#64748B;text-transform:uppercase;letter-spacing:0.06em;">Name</p>
                <p style="margin:0 0 16px;font-size:14px;font-weight:600;color:#0F1B2D;">${safeName}</p>
                <p style="margin:0 0 4px;font-size:12px;font-weight:600;color:#64748B;text-transform:uppercase;letter-spacing:0.06em;">Email</p>
                <p style="margin:0 0 16px;font-size:14px;"><a href="mailto:${safeEmail}" style="color:#FF5A1F;text-decoration:underline;">${safeEmail}</a></p>
                <p style="margin:0 0 8px;font-size:12px;font-weight:600;color:#64748B;text-transform:uppercase;letter-spacing:0.06em;">Message</p>
                <div style="background-color:#FAF8F5;border:1px solid #E5E0D8;border-radius:8px;padding:14px;font-size:14px;line-height:22px;color:#1E293B;">${safeMessage}</div>
              </div>
            </div>
          </div>
        `,
      })
    } catch {
      return {
        status: 'error',
        message: 'Failed to send message. Please try again or email directly.',
      }
    }
  }

  return {
    status: 'success',
    message: "Thanks — I'll reply within 24 hours.",
  }
}
