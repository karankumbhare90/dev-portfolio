import React from 'react'

type BadgeVariant = 'live' | 'codeOnly' | 'inProgress' | 'info' | 'destructive'

const BADGE_STYLES: Record<BadgeVariant, string> = {
  live: 'border-success-border bg-success-bg text-success',
  codeOnly: 'border-border bg-neutral-badge-bg text-neutral-badge',
  inProgress: 'border-warning-border bg-warning-bg text-warning',
  info: 'border-info-border bg-info-bg text-info',
  destructive: 'border-destructive-border bg-destructive-bg text-destructive',
}

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

export function Badge({ variant = 'live', className = '', children, ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[12px] leading-none font-medium ${BADGE_STYLES[variant]} ${className}`.trim()}
      {...props}
    >
      {children}
    </span>
  )
}

export function TechTag({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-border bg-card px-2.5 py-1 font-mono text-[13px] leading-none font-medium text-ink ${className}`.trim()}
    >
      {children}
    </span>
  )
}
