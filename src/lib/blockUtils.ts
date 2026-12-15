export function getBackgroundColor(backgroundColor?: string | null): string {
  return backgroundColor === 'white' ? 'bg-card' : 'bg-background'
}

export function getTextAlignment(textAlign?: string | null): string {
  if (textAlign === 'center') return 'text-center'
  if (textAlign === 'right') return 'text-right'
  return 'text-left'
}

export function getCustomClass(customClass?: string | null): string {
  return typeof customClass === 'string' ? customClass.trim() : ''
}
