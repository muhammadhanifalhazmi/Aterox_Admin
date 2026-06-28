import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  { label, error, type = 'text', className = '', ...props },
  ref
) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-atx-text">
          {label}
        </label>
      )}
      <input
        ref={ref}
        type={type}
        className={`px-4 py-2.5 rounded-xl border bg-white text-atx-text placeholder:text-atx-text-muted/50 outline-none transition-all duration-200
          ${error
            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
            : 'border-atx-border focus:border-atx-primary focus:ring-2 focus:ring-atx-primary-light'
          }
          ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 mt-0.5">{error}</span>
      )}
    </div>
  )
})

export default Input
