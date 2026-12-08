import React from 'react'

export interface FormFieldProps {
  label: string
  htmlFor: string
  required?: boolean
  error?: string
  children: React.ReactNode
}

export function FormField({ label, htmlFor, required, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col">
      <label htmlFor={htmlFor} className="mb-1.5 text-[14px] leading-[20px] font-medium text-ink">
        {label}
        {required && (
          <span className="ml-1 text-destructive" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-[12px] leading-[18px] text-destructive" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

export function Input({
  className = '',
  hasError = false,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { hasError?: boolean }) {
  const borderClass = hasError ? 'border-destructive' : 'border-border focus:border-accent'
  return (
    <input
      className={`h-10 w-full rounded-lg border bg-card px-3 text-[14px] text-foreground placeholder:text-faint disabled:opacity-50 ${borderClass} ${className}`.trim()}
      {...props}
    />
  )
}

export function Textarea({
  className = '',
  hasError = false,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { hasError?: boolean }) {
  const borderClass = hasError ? 'border-destructive' : 'border-border focus:border-accent'
  return (
    <textarea
      className={`min-h-[96px] w-full rounded-lg border bg-card p-3 text-[14px] text-foreground placeholder:text-faint disabled:opacity-50 ${borderClass} ${className}`.trim()}
      {...props}
    />
  )
}
