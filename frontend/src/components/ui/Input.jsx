import { useId } from 'react'
import clsx from 'clsx'

export default function Input({ label, error, className, ...props }) {
  const generated = useId()
  const id = props.id ?? generated
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      {label && <label htmlFor={id} className="label">{label}</label>}
      <input
        className={clsx(
          'input-field',
          error && 'border-danger focus:border-danger focus:ring-danger/20',
          className
        )}
        {...props}
        id={id} aria-invalid={!!error} aria-describedby={error ? generated + '-error' : props['aria-describedby']}
      />
      {error && <p id={generated + '-error'} role="alert" className="text-sm text-danger">{error}</p>}
    </div>
  )
}

export function Textarea({ label, error, className, ...props }) {
  const generated = useId()
  const id = props.id ?? generated
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      {label && <label htmlFor={id} className="label">{label}</label>}
      <textarea
        className={clsx(
          'input-field resize-none',
          error && 'border-danger',
          className
        )}
        rows={4}
        {...props}
        id={id} aria-invalid={!!error} aria-describedby={error ? generated + '-error' : props['aria-describedby']}
      />
      {error && <p id={generated + '-error'} role="alert" className="text-sm text-danger">{error}</p>}
    </div>
  )
}

export function Select({ label, error, children, className, ...props }) {
  const generated = useId()
  const id = props.id ?? generated
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      {label && <label htmlFor={id} className="label">{label}</label>}
      <select
        className={clsx('input-field appearance-none', error && 'border-danger', className)}
        {...props}
        id={id} aria-invalid={!!error} aria-describedby={error ? generated + '-error' : props['aria-describedby']}
      >
        {children}
      </select>
      {error && <p id={generated + '-error'} role="alert" className="text-sm text-danger">{error}</p>}
    </div>
  )
}
