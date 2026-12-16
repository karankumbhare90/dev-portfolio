import React from 'react'
import { CheckCircle2, Clock, Code2, ExternalLink } from 'lucide-react'
import { Badge, TechTag } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, KpiCard } from '@/components/ui/Card'
import { FormField, Input, Textarea } from '@/components/ui/Input'
import { Heading, Text } from '@/components/ui/Typography'

const COLOR_SWATCHES = [
  { name: 'Primary Navy', hex: '#0F1B2D', bg: 'bg-navy', text: 'text-white' },
  { name: 'Accent Orange', hex: '#FF5A1F', bg: 'bg-accent', text: 'text-white' },
  { name: 'Warm Paper', hex: '#FAF8F5', bg: 'bg-background', text: 'text-ink' },
  { name: 'Card White', hex: '#FFFFFF', bg: 'bg-card', text: 'text-ink' },
  { name: 'Border', hex: '#E5E0D8', bg: 'bg-border', text: 'text-ink' },
  { name: 'Foreground', hex: '#1E293B', bg: 'bg-foreground', text: 'text-white' },
  { name: 'Muted', hex: '#64748B', bg: 'bg-muted', text: 'text-white' },
  { name: 'Success', hex: '#15803D', bg: 'bg-success', text: 'text-white' },
  { name: 'Warning', hex: '#B45309', bg: 'bg-warning', text: 'text-white' },
  { name: 'Destructive', hex: '#DC2626', bg: 'bg-destructive', text: 'text-white' },
]

export default function StyleGuidePage() {
  return (
    <div className="container-app space-y-16 py-8 md:py-12">
      <header className="space-y-2 border-b border-border pb-6">
        <Heading as="h6">DESIGN SYSTEM</Heading>
        <Heading as="h1" hero>
          Karan Kumbhare — Style Guide
        </Heading>
        <Text variant="bodyLarge" className="max-w-2xl">
          Single source of truth for colours, typography, buttons, links, form controls, badges,
          cards, and tables across the entire portfolio.
        </Text>
      </header>

      <section className="space-y-4">
        <Heading as="h6">01 / COLOURS</Heading>
        <Heading as="h2">Palette Tokens</Heading>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {COLOR_SWATCHES.map((swatch) => (
            <Card key={swatch.name} className="overflow-hidden p-0 md:p-0">
              <div className={`h-16 w-full border-b border-border ${swatch.bg}`} />
              <div className="p-3">
                <p className="text-[14px] font-semibold text-ink">{swatch.name}</p>
                <p className="font-mono text-[12px] text-muted">{swatch.hex}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <Heading as="h6">02 / TYPOGRAPHY</Heading>
        <Heading as="h2">Inter Type Scale</Heading>
        <Card className="space-y-4">
          <Heading as="h1" hero>
            Hero H1 — 44px / 52px Bold
          </Heading>
          <Heading as="h1">Page H1 — 28px / 36px Bold</Heading>
          <Heading as="h2">Section H2 — 22px / 30px Semibold</Heading>
          <Heading as="h3">Card H3 — 18px / 26px Semibold</Heading>
          <Heading as="h4">H4 — 16px / 24px Semibold</Heading>
          <Heading as="h5">H5 — 14px / 22px Semibold</Heading>
          <Heading as="h6">H6 EYEBROW — 12px / 18px UPPERCASE</Heading>
          <Text variant="bodyLarge">Body Large — 16px / 26px Foreground (hero only)</Text>
          <Text variant="body">
            Body — 14px / 22px Foreground with an{' '}
            <a href="#links" className="text-accent underline">
              inline Accent Orange link
            </a>
            .
          </Text>
          <Text variant="description">
            Description — 14px / 22px Muted (used for every card, feature, and section).
          </Text>
          <Text variant="caption">Caption / Helper — 12px / 18px Muted</Text>
          <Text variant="mono">Mono — 13px / 20px ui-monospace (React · Next.js · TypeScript)</Text>
        </Card>
      </section>

      <section className="space-y-4" id="links">
        <Heading as="h6">03 / BUTTONS &amp; LINKS</Heading>
        <Heading as="h2">Interactive Controls</Heading>
        <Card className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg">
              Hire Me (lg)
            </Button>
            <Button variant="primary" size="md">
              Hire Me (md)
            </Button>
            <Button variant="primary" size="sm">
              Hire Me (sm)
            </Button>
            <Button variant="secondary" size="md">
              Download CV
            </Button>
            <Button variant="ghost" size="md">
              View Project
            </Button>
            <Button variant="primary" size="md" disabled>
              Disabled
            </Button>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-[14px]">
            <a href="#links" className="font-medium text-ink hover:underline">
              Default Navy Link
            </a>
            <a href="#links" className="inline-flex items-center gap-1 font-medium text-accent underline">
              Orange Project Link <ExternalLink size={14} strokeWidth={1.8} />
            </a>
            <a href="#links" className="text-muted transition-colors hover:text-ink">
              Footer Muted Link
            </a>
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <Heading as="h6">04 / BADGES &amp; TECH TAGS</Heading>
        <Heading as="h2">Status &amp; Stack Pills</Heading>
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="live">
              <CheckCircle2 size={14} strokeWidth={1.8} />
              Live
            </Badge>
            <Badge variant="codeOnly">
              <Code2 size={14} strokeWidth={1.8} />
              Code Only
            </Badge>
            <Badge variant="inProgress">
              <Clock size={14} strokeWidth={1.8} />
              In Progress
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TechTag>React</TechTag>
            <TechTag>Next.js</TechTag>
            <TechTag>TypeScript</TechTag>
            <TechTag>Tailwind CSS</TechTag>
            <TechTag>Shopify OS 2.0</TechTag>
            <TechTag>Payload CMS</TechTag>
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <Heading as="h6">05 / KPI CARDS &amp; FORMS</Heading>
        <Heading as="h2">Stats &amp; Form Fields</Heading>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          <KpiCard label="Experience" value="1y 10m" subline="Digiwhiz, Ahmedabad" />
          <KpiCard label="Shopify OS 2.0" value="10+" subline="Liquid Sections Shipped" />
          <KpiCard label="Projects" value="4+" subline="Production & Active" />
          <KpiCard label="B.E. IT" value="8.55" subline="CGPA / 10" />
        </div>

        <Card className="max-w-xl space-y-4">
          <FormField label="Name" htmlFor="sg-name" required>
            <Input id="sg-name" placeholder="Karan Kumbhare" />
          </FormField>
          <FormField
            label="Email"
            htmlFor="sg-email"
            required
            error="Please enter a valid email address."
          >
            <Input id="sg-email" placeholder="karankumbhare90@gmail.com" hasError />
          </FormField>
          <FormField label="Message" htmlFor="sg-msg" required>
            <Textarea id="sg-msg" placeholder="Tell me about the role or project..." />
          </FormField>
          <Button variant="primary">Send Message</Button>
        </Card>
      </section>

      <section className="space-y-4">
        <Heading as="h6">06 / TABLES</Heading>
        <Heading as="h2">Data Table</Heading>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="h-10 border-b border-border bg-background text-[12px] font-semibold uppercase tracking-[0.04em] text-muted">
                <th className="px-4">Project</th>
                <th className="px-4">Stack</th>
                <th className="px-4">Status</th>
                <th className="px-4 text-right">Year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[14px]">
              <tr className="h-12 hover:bg-background">
                <td className="px-4 font-medium text-ink">KarLedger</td>
                <td className="px-4 font-mono text-[13px] text-muted">Next.js · Postgres</td>
                <td className="px-4 text-warning">In Progress</td>
                <td className="px-4 text-right tabular-nums text-muted">2026</td>
              </tr>
              <tr className="h-12 hover:bg-background">
                <td className="px-4 font-medium text-ink">Task Synthex</td>
                <td className="px-4 font-mono text-[13px] text-muted">React · Convex</td>
                <td className="px-4 text-success">Live</td>
                <td className="px-4 text-right tabular-nums text-muted">2025</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
