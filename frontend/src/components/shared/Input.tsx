'use client'

import { InputHTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const inputId = id || props.name

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-nutriva-charcoal"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            'w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-nutriva-charcoal placeholder:text-nutriva-muted-gray/60 transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-nutriva-forest-500/20 focus:border-nutriva-forest-600',
            'disabled:cursor-not-allowed disabled:opacity-50',
            error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-nutriva-sage/30',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-600">{error}</p>}
        {!error && helperText && (
          <p className="text-xs text-nutriva-muted-gray">{helperText}</p>
        )}
      </div>
    )
  }
)

Input.displayName = 'Input'
