import type { GlobalConfig } from 'payload'
import {
  listingContentTab,
  navigationTab,
  scriptTab,
  seoTab,
} from '@/fields/pageTabs'
import { HeroBanner } from '@/blocks/HeroBanner'

export const HomePage: GlobalConfig = {
  slug: 'home-page',
  label: 'Home Page',
  admin: {
    group: 'Content',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        listingContentTab(),
        {
          label: 'Widget',
          fields: [
            {
              name: 'blocks',
              label: 'Block list',
              type: 'blocks',
              blocks: [HeroBanner],
            },
          ],
        },
        navigationTab(),
        scriptTab(),
        seoTab(),
      ],
    },
  ],
}
