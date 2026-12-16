import { describe, it, expect } from 'vitest'
import { Heading, Text } from '@/components/ui/Typography'
import { Button } from '@/components/ui/Button'
import { Badge, TechTag } from '@/components/ui/Badge'
import { Card, KpiCard } from '@/components/ui/Card'
import { FormField, Input, Textarea } from '@/components/ui/Input'
import StyleGuidePage from '@/app/(frontend)/style-guide/page'

describe('UI primitives', () => {
  it('exports all design system primitives', () => {
    expect(Heading).toBeDefined()
    expect(Text).toBeDefined()
    expect(Button).toBeDefined()
    expect(Badge).toBeDefined()
    expect(TechTag).toBeDefined()
    expect(Card).toBeDefined()
    expect(KpiCard).toBeDefined()
    expect(FormField).toBeDefined()
    expect(Input).toBeDefined()
    expect(Textarea).toBeDefined()
  })

  it('exports StyleGuidePage', () => {
    expect(StyleGuidePage).toBeDefined()
  })
})
