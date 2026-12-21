import React from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import config from '@payload-config'
import { ArrowLeft, CheckCircle2, Clock, Code2, ExternalLink, Github } from 'lucide-react'
import { Badge, TechTag } from '@/components/ui/Badge'
import { Card } from '@/components/ui/Card'
import { Heading, Text } from '@/components/ui/Typography'
import { ProjectGallerySlider, type GalleryImageItem } from '@/components/ProjectGallerySlider'
import { RichText } from '@payloadcms/richtext-lexical/react'
import { RenderBlocks, type PageBlock } from '@/components/RenderBlocks'
import { PageScripts } from '@/components/PageScripts'
import { ScrollReveal } from '@/components/ScrollReveal'
import { isSafeUrl } from '@/lib/security'

const getProjectBySlugCached = (slug: string) =>
  unstable_cache(
    async () => {
      const payload = await getPayload({ config })
      const res = await payload.find({
        collection: 'projects',
        where: { slug: { equals: slug } },
        depth: 2,
        limit: 1,
      })
      return res.docs[0] ?? null
    },
    [`project-${slug}`],
    { revalidate: 60, tags: [`project-${slug}`] },
  )()

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProjectBySlugCached(slug)

  if (!project) notFound()

  const statusVariant =
    project.status === 'Live'
      ? 'live'
      : project.status === 'Code Only'
        ? 'codeOnly'
        : 'inProgress'

  const categoryName =
    typeof project.category === 'object' && project.category !== null ? project.category.name : null

  const images: GalleryImageItem[] = []
  if (typeof project.coverImage === 'object' && project.coverImage?.url) {
    images.push({
      url: project.coverImage.url,
      alt: project.coverImage.alt || project.title,
    })
  }
  for (const item of project.galleryImages ?? []) {
    if (typeof item.image === 'object' && item.image?.url) {
      images.push({
        url: item.image.url,
        alt: item.image.alt || project.title,
      })
    }
  }

  const liveHref = project.liveUrl?.trim() && isSafeUrl(project.liveUrl.trim()) ? project.liveUrl.trim() : null
  const githubHref =
    project.githubUrl?.trim() && isSafeUrl(project.githubUrl.trim()) ? project.githubUrl.trim() : null

  const caseStudySections = [
    { title: 'Problem', body: project.caseStudy?.problem },
    { title: 'What I Built', body: project.caseStudy?.whatBuilt },
    { title: 'Tech Stack', body: project.caseStudy?.techStack },
    { title: 'What I Learned', body: project.caseStudy?.whatLearned },
  ].filter((s) => Boolean(s.body?.trim()))

  return (
    <>
      <PageScripts
        headerScript={project.headerScript}
        afterOpeningBodyScript={project.afterOpeningBodyScript}
        beforeClosingBodyScript={project.beforeClosingBodyScript}
      />
      <ScrollReveal immediate>
      <article className="container-app space-y-8">
        <div className="inner-wrap">
          <div className="flex flex-col items-start justify-start gap-8">
            <header className="w-full flex flex-col items-start justify-start gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-ink hover:underline"
              >
                <ArrowLeft size={16} strokeWidth={1.8} aria-hidden="true" />
                Back to Projects
              </Link>
              <div className="flex flex-wrap items-center gap-3">
                <Heading as="h6">CASE STUDY</Heading>
                <Badge variant={statusVariant}>
                  {project.status === 'Live' ? (
                    <CheckCircle2 size={14} strokeWidth={1.8} aria-hidden="true" />
                  ) : project.status === 'Code Only' ? (
                    <Code2 size={14} strokeWidth={1.8} aria-hidden="true" />
                  ) : (
                    <Clock size={14} strokeWidth={1.8} aria-hidden="true" />
                  )}
                  {project.status}
                </Badge>
                {categoryName && <TechTag>{categoryName}</TechTag>}
              </div>
              <Heading as="h1" hero>
                {project.title}
              </Heading>
              {(project.techTags ?? []).length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {(project.techTags ?? []).map((t, i) => (
                    <TechTag key={`${t.tag}-${i}`}>{t.tag}</TechTag>
                  ))}
                </div>
              )}
              {(liveHref || githubHref) && (
                <div className="flex flex-wrap items-center gap-5 text-[14px]">
                  {liveHref && (
                    <a
                      href={liveHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                    >
                      View Live <ExternalLink size={14} strokeWidth={1.8} />
                    </a>
                  )}
                  {githubHref && (
                    <a
                      href={githubHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
                    >
                      <Github size={14} strokeWidth={1.8} /> GitHub
                    </a>
                  )}
                </div>
              )}
            </header>

            <ProjectGallerySlider images={images} />

            {Boolean((project as unknown as { content?: unknown }).content) && (
              <div className="rich-text-content content-wrap w-full">
                <RichText
                  data={
                    (project as unknown as { content?: unknown }).content as Parameters<
                      typeof RichText
                    >[0]['data']
                  }
                />
              </div>
            )}

            {caseStudySections.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {caseStudySections.map((sec) => (
                  <Card key={sec.title}>
                    <Heading as="h2">{sec.title}</Heading>
                    <Text variant="description" className="mt-2 whitespace-pre-line">
                      {sec.body?.trim()}
                    </Text>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
      </ScrollReveal>

      <RenderBlocks blocks={(project.blocks ?? []) as PageBlock[]} />
    </>
  )
}
