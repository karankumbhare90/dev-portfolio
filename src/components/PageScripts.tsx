import React from 'react'

export interface PageScriptsProps {
  headerScript?: string | null
  afterOpeningBodyScript?: string | null
  beforeClosingBodyScript?: string | null
}

export function PageScripts({
  headerScript,
  afterOpeningBodyScript,
  beforeClosingBodyScript,
}: PageScriptsProps) {
  const scripts = [headerScript, afterOpeningBodyScript, beforeClosingBodyScript]
    .map((s) => (typeof s === 'string' ? s.trim() : ''))
    .filter(Boolean)

  if (scripts.length === 0) return null

  return (
    <>
      {scripts.map((html, idx) => (
        <div key={idx} dangerouslySetInnerHTML={{ __html: html }} />
      ))}
    </>
  )
}
