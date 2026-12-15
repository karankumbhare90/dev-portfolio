import { describe, it, expect } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import { Text } from '@/blocks/Text'
import { TextBlock } from '@/components/blocks/TextBlock'
import { getBackgroundColor, getTextAlignment, getCustomClass } from '@/lib/blockUtils'

describe('Shared Text block, _introText, _introLinks, and componentSettingsTab', () => {
  it('defines Text block with Content and Setting tabs', () => {
    expect(Text.slug).toBe('text')
    const tabsField = Text.fields.find((f) => f.type === 'tabs')
    expect(tabsField).toBeDefined()
    if (tabsField && tabsField.type === 'tabs') {
      const tabLabels = tabsField.tabs.map((t) => ('label' in t ? t.label : ''))
      expect(tabLabels).toContain('Content')
      expect(tabLabels).toContain('Setting')

      const settingTab = tabsField.tabs.find((t) => 'label' in t && t.label === 'Setting')
      const settingFields = (settingTab?.fields || []).map((f) => ('name' in f ? f.name : ''))
      expect(settingFields).toContain('backgroundColor')
      expect(settingFields).toContain('textAlign')
      expect(settingFields).toContain('hideComponent')
    }
  })

  it('renders TextBlock with white background, center alignment, customClass, and inner-wrap/container', () => {
    const html = renderToStaticMarkup(
      <TextBlock
        subheading="Intro"
        heading="Hello World"
        headingSize="h2"
        description="Test description"
        backgroundColor="white"
        textAlign="center"
        customClass="padding-top-40"
        hideComponent={false}
      />,
    )
    expect(html).toContain('bg-card')
    expect(html).toContain('text-center')
    expect(html).toContain('padding-top-40')
    expect(html).toContain('inner-wrap')
    expect(html).toContain('container')
    expect(html).toContain('Hello World')
  })

  it('blockUtils helpers return expected classes', () => {
    expect(getBackgroundColor('white')).toBe('bg-card')
    expect(getBackgroundColor('cream')).toBe('bg-background')
    expect(getTextAlignment('center')).toBe('text-center')
    expect(getTextAlignment('right')).toBe('text-right')
    expect(getTextAlignment('left')).toBe('text-left')
    expect(getCustomClass('  padding-top-40  ')).toBe('padding-top-40')
  })

  it('hides TextBlock when hideComponent is true', () => {
    const html = renderToStaticMarkup(
      <TextBlock heading="Hidden" hideComponent={true} />,
    )
    expect(html).toBe('')
  })
})
