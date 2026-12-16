import type { Tab } from 'payload'

export function listingContentTab(): Tab {
  return {
    label: 'Listing Content',
    fields: [
      {
        name: 'listingImage',
        label: 'Image',
        type: 'upload',
        relationTo: 'media',
      },
      {
        name: 'listingTitle',
        label: 'Title',
        type: 'text',
      },
      {
        name: 'listingSummary',
        label: 'Summary',
        type: 'textarea',
      },
    ],
  }
}

export function bannerTab(): Tab {
  return {
    label: 'Banner',
    fields: [
      {
        name: 'displayBannerSection',
        label: 'Display Banner Section',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'bannerTitle',
        label: 'Banner Title',
        type: 'text',
      },
      {
        name: 'bannerDescription',
        label: 'Banner Description',
        type: 'textarea',
      },
    ],
  }
}

export function navigationTab(): Tab {
  return {
    label: 'Navigation',
    fields: [
      {
        name: 'navigationTitle',
        label: 'Navigation Title',
        type: 'text',
      },
      {
        name: 'hideFromAllNavigation',
        label: 'Hide From All Navigation',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'hideFromSitemap',
        label: 'Hide From Sitemap',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'hideFromXmlSitemap',
        label: 'Hide From XML Sitemap',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'breadcrumbTitle',
        label: 'Breadcrumb Title',
        type: 'checkbox',
        defaultValue: false,
      },
    ],
  }
}

export function scriptTab(): Tab {
  return {
    label: 'Script',
    fields: [
      {
        name: 'headerScript',
        label: 'Header',
        type: 'textarea',
      },
      {
        name: 'afterOpeningBodyScript',
        label: 'After Opening body script',
        type: 'textarea',
      },
      {
        name: 'beforeClosingBodyScript',
        label: 'Before closing body script',
        type: 'textarea',
      },
    ],
  }
}

export function seoTab(): Tab {
  return {
    label: 'SEO',
    fields: [
      {
        name: 'webPageTitle',
        label: 'Web Page Title',
        type: 'text',
      },
      {
        name: 'webPageDescription',
        label: 'Web Page Description',
        type: 'textarea',
      },
      {
        name: 'metaKeywords',
        label: 'Meta keywords',
        type: 'text',
      },
      {
        name: 'noIndex',
        label: 'No index',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'noFollow',
        label: 'No follow',
        type: 'checkbox',
        defaultValue: false,
      },
      {
        name: 'ogTitle',
        label: 'Open Graph Title',
        type: 'text',
      },
      {
        name: 'ogDescription',
        label: 'Open Graph description',
        type: 'text',
      },
      {
        name: 'ogImage',
        label: 'Open Graph Image',
        type: 'upload',
        relationTo: 'media',
      },
    ],
  }
}
