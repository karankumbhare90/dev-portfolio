import type { Field } from 'payload'

export const LUCIDE_ICON_OPTIONS = [
  { label: 'GitHub', value: 'Github' },
  { label: 'LinkedIn', value: 'Linkedin' },
  { label: 'Code / LeetCode', value: 'Code2' },
  { label: 'Globe / Website', value: 'Globe' },
  { label: 'Mail / Email', value: 'Mail' },
  { label: 'Phone', value: 'Phone' },
  { label: 'MapPin / Location', value: 'MapPin' },
  { label: 'External Link', value: 'ExternalLink' },
  { label: 'Arrow Right', value: 'ArrowRight' },
  { label: 'FileText / Resume', value: 'FileText' },
  { label: 'Briefcase / Work', value: 'Briefcase' },
  { label: 'Folder / Project', value: 'Folder' },
  { label: 'Layers / Stack', value: 'Layers' },
  { label: 'Terminal', value: 'Terminal' },
  { label: 'Cpu', value: 'Cpu' },
  { label: 'Zap / Performance', value: 'Zap' },
  { label: 'Shield', value: 'Shield' },
  { label: 'Twitter / X', value: 'Twitter' },
  { label: 'Youtube', value: 'Youtube' },
  { label: 'Instagram', value: 'Instagram' },
  { label: 'Atom (React)', value: 'Atom' },
  { label: 'Triangle (Next.js)', value: 'Triangle' },
  { label: 'Wind (Tailwind CSS)', value: 'Wind' },
  { label: 'Braces (JS / TS)', value: 'Braces' },
  { label: 'FileCode (HTML / CSS)', value: 'FileCode' },
  { label: 'Database (Postgres / Mongo)', value: 'Database' },
  { label: 'Server (Node / Express)', value: 'Server' },
  { label: 'ShoppingBag (Shopify)', value: 'ShoppingBag' },
  { label: 'GitBranch (Git)', value: 'GitBranch' },
  { label: 'Package (npm)', value: 'Package' },
  { label: 'Palette (Tailwind / Figma)', value: 'Palette' },
  { label: 'Layout (UI / Frontend)', value: 'Layout' },
  { label: 'Cloud (Vercel / Netlify)', value: 'Cloud' },
  { label: 'Wrench (Tools)', value: 'Wrench' },
  { label: 'Sparkles (AI / Antigravity)', value: 'Sparkles' },
  { label: 'Blocks (CMS / Payload)', value: 'Blocks' },
  { label: 'Send (Postman / API)', value: 'Send' },
  { label: 'Code (VS Code / IDE)', value: 'Code' },
  { label: 'HardDrive (Postgres / SQL)', value: 'HardDrive' },
  { label: 'Leaf (MongoDB)', value: 'Leaf' },
  { label: 'Box (Docker / Container)', value: 'Box' },
  { label: 'Figma (Design)', value: 'Figma' },
  { label: 'Compass (Bootstrap / CSS)', value: 'Compass' },
  { label: 'FlaskConical (Testing / Vitest)', value: 'FlaskConical' },
  { label: 'Network (GraphQL / REST)', value: 'Network' },
  { label: 'Settings (Config / CI)', value: 'Settings' },
  { label: 'Workflow (Automation / CI)', value: 'Workflow' },
  { label: 'Rocket (Deploy / Vercel / Netlify)', value: 'Rocket' },
  { label: 'Lock (Auth / Security)', value: 'Lock' },
  { label: 'Store (Shopify / Commerce)', value: 'Store' },
  { label: 'Accessibility (A11y / UI)', value: 'Accessibility' },
  { label: 'Award (Achievement)', value: 'Award' },
  { label: 'GraduationCap (Education)', value: 'GraduationCap' },
  { label: 'Droplet (Liquid)', value: 'Droplet' },
  { label: 'FileJson (JSON Templates)', value: 'FileJson' },
  { label: 'FolderGit2 (GitHub)', value: 'FolderGit2' },
  { label: 'LayoutGrid (Grid / Prisma)', value: 'LayoutGrid' },
  { label: 'PanelTop (Frontend)', value: 'PanelTop' },
  { label: 'PenTool (Figma / Design)', value: 'PenTool' },
  { label: 'Table (Prisma / Schema)', value: 'Table' },
  { label: 'Tags (Metafields)', value: 'Tags' },
  { label: 'Wand2 (Figma Make / AI)', value: 'Wand2' },
  { label: 'Waypoints (REST APIs)', value: 'Waypoints' },
]

export interface MultiUrlPickerOptions {
  includeIcon?: boolean
  includeButtonStyle?: boolean
  maxRows?: number
}

/**
 * Reusable Multi URL Picker field array:
 * supports picking any existing Page, Blog Post, Project, Media, or External URL.
 */
export function multiUrlPicker(
  name: string,
  label: string,
  options: MultiUrlPickerOptions = { includeIcon: false },
): Field {
  const fields: Field[] = [
    {
      name: 'label',
      label: 'Label',
      type: 'text',
      required: true,
    },
    ...(options.includeIcon === true
      ? [
          {
            name: 'icon',
            label: 'Icon (Lucide)',
            type: 'select',
            options: LUCIDE_ICON_OPTIONS,
            admin: {
              isClearable: true,
            },
          } satisfies Field,
        ]
      : []),
    {
      name: 'linkType',
      dbName: 'lt',
      label: 'Link Type',
      type: 'radio',
      defaultValue: 'internal',
      options: [
        { label: 'Internal (Page / Media)', value: 'internal' },
        { label: 'Global / Built-in Page', value: 'global' },
        { label: 'External URL', value: 'external' },
      ],
      admin: {
        layout: 'horizontal',
      },
    },
    {
      name: 'internalLink',
      label: 'Internal Page / Media',
      type: 'relationship',
      relationTo: ['pages', 'blog-posts', 'projects', 'media'],
      admin: {
        condition: (_, siblingData) =>
          siblingData?.linkType === 'internal' || !siblingData?.linkType,
      },
    },
    {
      name: 'globalPage',
      dbName: 'gp',
      label: 'Global / Built-in Page',
      type: 'select',
      options: [
        { label: 'Home (/)', value: '/' },
        { label: 'Projects (/projects)', value: '/projects' },
        { label: 'Blog (/blog)', value: '/blog' },
        { label: 'Resume (/resume)', value: '/resume' },
        { label: 'Sitemap (/sitemap)', value: '/sitemap' },
      ],
      admin: {
        condition: (_, siblingData) => siblingData?.linkType === 'global',
      },
    },
    {
      name: 'link',
      label: 'External URL',
      type: 'text',
      admin: {
        condition: (_, siblingData) => siblingData?.linkType === 'external',
      },
    },
    {
      name: 'linkTitle',
      label: 'Link Title',
      type: 'text',
    },
    ...(options.includeButtonStyle === true
      ? [
          {
            name: 'buttonStyle',
            dbName: 'btn_sty',
            label: 'Button Style',
            type: 'select',
            defaultValue: 'primary',
            options: [
              { label: 'Primary', value: 'primary' },
              { label: 'Secondary', value: 'secondary' },
              { label: 'Ghost (No BG / Border)', value: 'ghost' },
            ],
          } satisfies Field,
          {
            name: 'buttonIcon',
            dbName: 'btn_ico',
            label: 'Button Icon (Lucide)',
            type: 'select',
            options: LUCIDE_ICON_OPTIONS,
            admin: {
              isClearable: true,
            },
          } satisfies Field,
          {
            name: 'buttonIconPosition',
            dbName: 'btn_pos',
            label: 'Button Icon Position',
            type: 'select',
            defaultValue: 'left',
            options: [
              { label: 'Left', value: 'left' },
              { label: 'Right', value: 'right' },
            ],
          } satisfies Field,
        ]
      : []),
    {
      name: 'openInNewTab',
      label: 'Open in New Tab',
      type: 'checkbox',
      defaultValue: false,
    },
  ]

  return {
    name,
    label,
    type: 'array',
    ...(options.maxRows ? { maxRows: options.maxRows } : {}),
    fields,
  }
}
