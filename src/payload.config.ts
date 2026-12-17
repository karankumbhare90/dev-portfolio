import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { BlogPosts } from './collections/BlogPosts'
import { BlogCategories } from './collections/BlogCategories'
import { Projects } from './collections/Projects'
import { ProjectCategories } from './collections/ProjectCategories'
import { GlobalSettings } from './globals/GlobalSettings'
import { Navigation } from './globals/Navigation'
import { Footer } from './globals/Footer'
import { HomePage } from './globals/HomePage'
import { BlogLandingPage } from './globals/BlogLandingPage'
import { ProjectListingPage } from './globals/ProjectListingPage'
import { Resume } from './globals/Resume'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeNavLinks: ['@/components/admin/ContentTreeNav#ContentTreeNav'],
    },
  },
  collections: [Users, Media, Pages, BlogPosts, BlogCategories, Projects, ProjectCategories],
  globals: [
    GlobalSettings,
    Navigation,
    Footer,
    HomePage,
    BlogLandingPage,
    ProjectListingPage,
    Resume,
  ],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
  }),
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
    }),
  ],
  sharp,
})
