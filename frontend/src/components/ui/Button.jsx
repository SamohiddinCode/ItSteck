import clsx from 'clsx'
import Spinner from './Spinner'

const variants = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  ghost: 'hover:bg-surface-2 text-muted hover:text-text',
  danger: 'bg-danger/10 hover:bg-danger/20 text-danger border border-danger/20',
}
const sizes = { sm: 'btn-sm', md: '', lg: 'btn-lg' }

export default function Button({
  children, variant = 'primary', size = 'md',
  loading, disabled, className, ...props
}) {
  return (
    <button
      className={clsx('btn', variants[variant], sizes[size], className)}
      aria-busy={loading || undefined}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Spinner size="sm" />}
      {children}
    </button>
  )
}
