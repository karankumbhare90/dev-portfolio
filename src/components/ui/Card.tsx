import React from 'react'

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean
}

export function Card({ hoverable = false, className = '', children, ...props }: CardProps) {
  const hoverClass = hoverable
    ? 'transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md'
    : ''

  return (
    <div
      className={`rounded-xl border border-border bg-card p-4 md:p-6 ${hoverClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  )
}

export function KpiCard({
  label,
  value,
  subline,
}: {
  label: string
  value: string
  subline: string
}) {
  return (
    <Card>
      <h6 className="text-[12px] leading-[18px] font-semibold uppercase tracking-[0.06em] text-muted">
        {label}
      </h6>
      <p className="mt-2 text-[28px] leading-[36px] font-bold tabular-nums text-ink">{value}</p>
      <p className="mt-1 text-[12px] leading-[18px] text-muted">{subline}</p>
    </Card>
  )
}
