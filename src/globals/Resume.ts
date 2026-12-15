import type { GlobalConfig } from 'payload'

export const Resume: GlobalConfig = {
  slug: 'resume',
  label: 'Resume Page',
  admin: {
    group: 'Pages',
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      async () => {
        try {
          const { revalidateTag } = await import('next/cache')
          revalidateTag('resume')
        } catch {
          // Ignore outside Next.js request/cache context
        }
      },
    ],
  },
  fields: [
    {
      name: 'fullName',
      label: 'Full Name (optional override)',
      type: 'text',
      admin: {
        description: 'Defaults to Site Name from Global Settings if left empty.',
      },
    },
    {
      name: 'role',
      label: 'Role / Headline',
      type: 'text',
      required: true,
      defaultValue: 'Frontend / React / Next.js Developer',
    },
    {
      name: 'availabilityBadge',
      label: 'Availability Badge',
      type: 'text',
      defaultValue: 'Open to Frontend roles',
    },
    {
      name: 'summary',
      label: 'Summary',
      type: 'textarea',
      required: true,
      defaultValue:
        'Frontend Developer with 1 year 10 months of production experience at Digiwhiz (Ahmedabad), building accessible, responsive web applications in React, Next.js, and TypeScript. Led a Shopify Online Store 2.0 migration delivering 10+ reusable Liquid sections, JSON templates, and Metafields.',
    },
    {
      name: 'experience',
      label: 'Experience',
      type: 'array',
      dbName: 'resume_exp',
      fields: [
        {
          name: 'role',
          label: 'Role & Company',
          type: 'text',
          required: true,
        },
        {
          name: 'period',
          label: 'Period',
          type: 'text',
          required: true,
        },
        {
          name: 'bullets',
          label: 'Bullet Points',
          type: 'array',
          dbName: 'resume_exp_bullets',
          fields: [
            {
              name: 'text',
              label: 'Bullet',
              type: 'text',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'maxProjects',
      label: 'Max Projects to Display',
      type: 'number',
      defaultValue: 4,
      min: 1,
      max: 12,
      admin: {
        description: 'Projects are pulled automatically from the Projects collection.',
      },
    },
    {
      name: 'skillGroups',
      label: 'Technical Skills',
      type: 'array',
      dbName: 'resume_skills',
      fields: [
        {
          name: 'category',
          label: 'Category',
          type: 'text',
          required: true,
        },
        {
          name: 'items',
          label: 'Skills (comma-separated)',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'education',
      label: 'Education',
      type: 'array',
      dbName: 'resume_edu',
      fields: [
        {
          name: 'degree',
          label: 'Degree & Institution',
          type: 'text',
          required: true,
        },
        {
          name: 'period',
          label: 'Period',
          type: 'text',
          required: true,
        },
        {
          name: 'score',
          label: 'Score / CGPA',
          type: 'text',
        },
      ],
    },
    {
      name: 'hireMeLabel',
      label: 'Hire Me Button Label',
      type: 'text',
      defaultValue: 'Hire Me',
    },
    {
      name: 'hireMeHref',
      label: 'Hire Me Button Link',
      type: 'text',
      defaultValue: '/#contact',
    },
    {
      name: 'hideFromSitemap',
      label: 'Hide from HTML Sitemap',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'hideFromXmlSitemap',
      label: 'Hide from XML Sitemap',
      type: 'checkbox',
      defaultValue: false,
    },
  ],
}
