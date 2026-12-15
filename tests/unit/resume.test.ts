import { describe, it, expect } from 'vitest'
import { Resume } from '@/globals/Resume'
import { PrintResumeButton } from '@/components/PrintResumeButton'

describe('Resume global & page components', () => {
  it('defines Resume global with expected slug and fields', () => {
    expect(Resume.slug).toBe('resume')
    const fieldNames = Resume.fields.map((f) => ('name' in f ? f.name : ''))
    expect(fieldNames).toContain('role')
    expect(fieldNames).toContain('summary')
    expect(fieldNames).toContain('experience')
    expect(fieldNames).toContain('maxProjects')
    expect(fieldNames).toContain('skillGroups')
    expect(fieldNames).toContain('education')
  })

  it('exports PrintResumeButton component', () => {
    expect(typeof PrintResumeButton).toBe('function')
  })
})
