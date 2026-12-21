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
  getHomePageCached,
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
  const [settings, homePage] = await Promise.all([
    getGlobalSettingsCached(),
    getHomePageCached(),
  ])
  const title =
    homePage?.webPageTitle ||
    settings?.metaTitle ||
    settings?.siteName ||
    'Karan Kumbhare — Frontend Developer'
  const description =
    homePage?.webPageDescription ||
    settings?.metaDescription ||
    'Frontend Developer building fast, accessible React & Next.js web applications.'

  const ogImageObj =
    (typeof homePage?.ogImage === 'object' && homePage.ogImage !== null ? homePage.ogImage : null) ||
    (typeof settings?.socialSetting?.ogImage === 'object' &&
    settings.socialSetting.ogImage !== null
      ? settings.socialSetting.ogImage
      : null) ||
    (typeof settings?.logo === 'object' && settings.logo !== null ? settings.logo : null)

  const ogImageUrl = ogImageObj?.url || undefined

  return {
    title,
    description,
    keywords: homePage?.metaKeywords || settings?.metaKeywords || undefined,
    openGraph: {
      title: homePage?.ogTitle || settings?.socialSetting?.ogTitle || title,
      description:
        homePage?.ogDescription || settings?.socialSetting?.ogDescription || description,
      ...(ogImageUrl ? { images: [{ url: ogImageUrl }] } : {}),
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
      buttonStyle:
        item.buttonStyle === 'secondary'
          ? 'secondary'
          : item.buttonStyle === 'ghost'
            ? 'ghost'
            : 'primary',
      buttonIcon: item.buttonIcon ?? undefined,
      buttonIconPosition: item.buttonIconPosition === 'right' ? 'right' : 'left',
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

  const headerLogoUrl =
    typeof settings?.logo === 'object' && settings.logo !== null ? settings.logo.url : null
  const footerLogoUrl =
    typeof footer?.footerLogo === 'object' && footer.footerLogo !== null
      ? footer.footerLogo.url
      : headerLogoUrl

  return (
    <html lang="en" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <noscript>
          <style>{`.reveal-section { opacity: 1 !important; transform: none !important; transition: none !important; }`}</style>
        </noscript>
        <Header
          siteName={settings?.siteName}
          logoUrl={headerLogoUrl}
          navLinks={navLinks}
          topHeaderLinks={topHeaderLinks}
        />
        <main className="flex-1">{children}</main>
        <Footer
          siteName={settings?.siteName}
          logoUrl={footerLogoUrl}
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
