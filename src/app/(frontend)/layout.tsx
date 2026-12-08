import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import React from 'react'
import { Header, type HeaderButtonLink, type HeaderNavLink } from '@/components/Header'
import {
  Footer,
  type FooterColumn,
  type FooterLinkItem,
  type FooterSocialItem,
} from '@/components/Footer'
import {
  getFooterCached,
  getGlobalSettingsCached,
  getNavigationCached,
  resolvePickerUrl,
  type PickerLinkItem,
} from '@/lib/siteData'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getGlobalSettingsCached()
  const title = settings?.metaTitle || settings?.siteName || 'Karan Kumbhare — Frontend Developer'
  const description =
    settings?.metaDescription ||
    'Frontend Developer building fast, accessible React & Next.js web applications.'

  return {
    title,
    description,
    keywords: settings?.metaKeywords || undefined,
    openGraph: {
      title: settings?.socialSetting?.ogTitle || title,
      description: settings?.socialSetting?.ogDescription || description,
    },
  }
}

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [settings, navigation, footer] = await Promise.all([
    getGlobalSettingsCached(),
    getNavigationCached(),
    getFooterCached(),
  ])

  const navLinks: HeaderNavLink[] = (navigation?.mainLinks ?? [])
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.label))
    .map((item) => ({
      label: item.label ?? '',
      href: resolvePickerUrl(item as PickerLinkItem),
      title: item.linkTitle ?? undefined,
      openInNewTab: Boolean(item.openInNewTab),
    }))

  const topHeaderLinks: HeaderButtonLink[] = (navigation?.topHeaderLinks ?? [])
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.label))
    .slice(0, 2)
    .map((item) => ({
      label: item.label ?? '',
      href: resolvePickerUrl(item as PickerLinkItem),
      buttonStyle: item.buttonStyle === 'secondary' ? 'secondary' : 'primary',
      openInNewTab: Boolean(item.openInNewTab),
    }))

  const footerColumns: FooterColumn[] = (footer?.footerLinks ?? []).map((col) => ({
    heading: col.heading ?? '',
    links: (col.links ?? []).map((l) => ({
      label: l.label ?? '',
      href: resolvePickerUrl(l as PickerLinkItem),
      openInNewTab: Boolean(l.openInNewTab),
    })),
  }))

  const footerRightLinks: FooterLinkItem[] = (footer?.footerRightLinks ?? []).map((l) => ({
    label: l.label ?? '',
    href: resolvePickerUrl(l as PickerLinkItem),
    openInNewTab: Boolean(l.openInNewTab),
  }))

  const socialLinks: FooterSocialItem[] = (navigation?.socialLinks ?? [])
    .filter((item): item is NonNullable<typeof item> => Boolean(item?.label))
    .map((item) => ({
      label: item.label ?? '',
      href: resolvePickerUrl(item as PickerLinkItem),
      icon: item.icon ?? undefined,
      openInNewTab: item.openInNewTab ?? true,
    }))

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <Header siteName={settings?.siteName} navLinks={navLinks} topHeaderLinks={topHeaderLinks} />
        <main className="flex-1">{children}</main>
        <Footer
          siteName={settings?.siteName}
          description={footer?.description}
          copyrightText={footer?.copyrightText}
          columns={footerColumns}
          leftText={footer?.footerLeftText}
          rightLinks={footerRightLinks}
          socialLinks={socialLinks}
          openRoles={footer?.openRoles}
          shortLocation={settings?.shortLocation}
          email={settings?.emailAddress}
        />
      </body>
    </html>
  )
}
