import { describe, it, expect } from 'vitest'
import { GET } from '@/app/llms.txt/route'

describe('/llms.txt route', () => {
  it('exports GET handler', () => {
    expect(typeof GET).toBe('function')
  })
})
