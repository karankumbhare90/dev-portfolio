import React from 'react'
import { getBackgroundColor, getCustomClass } from '@/lib/blockUtils'

export interface BlockSectionProps {
  backgroundColor?: 'cream' | 'white' | string | null
  hideComponent?: boolean | null
  children: React.ReactNode
  className?: string
}

export function BlockSection({
  backgroundColor = 'cream',
  hideComponent = false,
  children,
  className = '',
}: BlockSectionProps) {
  if (hideComponent) return null

  const bgClass = getBackgroundColor(backgroundColor)
  const customClass = getCustomClass(className)

  return (
    <>
      {children}
    </>
  )
}
