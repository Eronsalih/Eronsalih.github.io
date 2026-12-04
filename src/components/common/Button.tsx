import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'ghost'

const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors duration-150 disabled:opacity-50'
const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent shadow-soft hover:opacity-90',
  secondary: 'border border-border bg-surface text-fg shadow-soft hover:bg-accent-soft',
  ghost: 'text-fg hover:bg-accent-soft',
}

interface CommonProps {
  variant?: Variant
  children: ReactNode
  className?: string
}

/** Internal route link styled as a button. */
export function ButtonLink({
  to,
  variant = 'primary',
  children,
  className = '',
}: CommonProps & { to: string }) {
  return (
    <Link to={to} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}

/** External link (opens in a new tab safely). */
export function ExternalButtonLink({
  variant = 'secondary',
  children,
  className = '',
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Button({
  variant = 'primary',
  children,
  className = '',
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type="button" className={`${base} ${variants[variant]} ${className}`} {...rest}>
      {children}
    </button>
  )
}
