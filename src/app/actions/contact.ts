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

async function verifyRecaptchaToken(token: string, secretKey: string): Promise<boolean> {
  if (!token) return false
  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret: secretKey, response: token }),
    })
    const data = (await res.json()) as { success?: boolean; score?: number }
    return Boolean(data.success && (data.score === undefined || data.score >= 0.5))
  } catch {
    return false
  }
}

export async function submitContactForm(
  _prevState: ContactActionState,
  formData: FormData,
): Promise<ContactActionState> {
  const name = sanitizeText(String(formData.get('name') ?? ''), 120)
  const email = sanitizeText(String(formData.get('email') ?? ''), 160)
  const message = sanitizeText(String(formData.get('message') ?? ''), 2000)
  const recaptchaToken = sanitizeText(String(formData.get('recaptchaToken') ?? ''), 4096)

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

  const recaptchaSecret = process.env.RECAPTCHA_SECRET_KEY?.trim()
  if (recaptchaSecret) {
    const isHuman = await verifyRecaptchaToken(recaptchaToken, recaptchaSecret)
    if (!isHuman) {
      return {
        status: 'error',
        message: 'reCAPTCHA verification failed. Please refresh and try again.',
      }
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

      await transporter.sendMail({
        from: `"Karan Kumbhare" <${user}>`,
        to: email,
        subject: 'Thank you for contacting Karan Kumbhare',
        text: `Hi ${name},\n\nThank you for reaching out! I have received your message and will reply within 24 hours.\n\nBest regards,\nKaran Kumbhare`,
        html: `
          <div style="background-color:#FAF8F5;padding:32px 16px;font-family:Inter,Arial,sans-serif;color:#1E293B;">
            <div style="max-width:560px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E0D8;border-radius:12px;overflow:hidden;">
              <div style="background-color:#0F1B2D;padding:20px 24px;">
                <span style="font-size:20px;font-weight:700;color:#FFFFFF;letter-spacing:-0.02em;">Karan<span style="color:#FF5A1F;">.</span></span>
                <p style="margin:4px 0 0;font-size:12px;color:#B9C9DE;text-transform:uppercase;letter-spacing:0.06em;">Thank You for Reaching Out</p>
              </div>
              <div style="padding:24px;">
                <p style="margin:0 0 12px;font-size:15px;font-weight:600;color:#0F1B2D;">Hi ${safeName},</p>
                <p style="margin:0 0 16px;font-size:14px;line-height:22px;color:#1E293B;">
                  Thank you for contacting me! I have received your message and will reply within 24 hours.
                </p>
                <p style="margin:0;font-size:14px;line-height:22px;color:#64748B;">
                  Best regards,<br />
                  <strong style="color:#0F1B2D;">Karan Kumbhare</strong>
                </p>
              </div>
            </div>
          </div>
        `,
      })
    } catch (err) {
      console.error('Contact form SMTP error:', err)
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
