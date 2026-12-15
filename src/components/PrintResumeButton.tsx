'use client'

import { Printer } from 'lucide-react'

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground cursor-pointer"
    >
      <Printer className="h-3.5 w-3.5" aria-hidden="true" />
      <span>A4 Print-Ready (Ctrl/Cmd + P)</span>
    </button>
  )
}
