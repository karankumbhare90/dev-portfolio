import { describe, it, expect, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import React from 'react'
import NotFound from '@/app/(frontend)/not-found'
import ErrorPage from '@/app/(frontend)/error'

describe('Error pages (404 & 500)', () => {
  it('renders 404 NotFound page', () => {
    const html = renderToStaticMarkup(<NotFound />)
    expect(html).toContain('Error 404')
    expect(html).toContain('Page not found.')
    expect(html).toContain('Back to Home')
  })

  it('renders 500 ErrorPage with retry button', () => {
    const html = renderToStaticMarkup(
      <ErrorPage error={new Error('Boom')} reset={vi.fn()} />,
    )
    expect(html).toContain('Error 500')
    expect(html).toContain('Something went wrong.')
    expect(html).toContain('Try Again')
  })
})
