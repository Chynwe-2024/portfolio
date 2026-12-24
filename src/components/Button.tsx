import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import arrowNavy from '../assets/icons/arrow-navy.svg'
import arrowWhite from '../assets/icons/arrow-white.svg'

type Variant = 'primary' | 'outline' | 'outline-light' | 'light'

interface ButtonProps {
  children: ReactNode
  variant?: Variant
  /** Internal route (uses the router) or external URL (opens in a new tab). */
  to?: string
  href?: string
  onClick?: () => void
  className?: string
}

const styles: Record<Variant, string> = {
  primary: 'bg-cobalt text-white hover:bg-navy',
  outline: 'border-[1.2px] border-navy text-navy hover:bg-navy hover:text-ivory',
  'outline-light': 'border-[1.2px] border-ivory text-ivory hover:bg-ivory hover:text-navy',
  light: 'bg-white text-navy hover:bg-navy hover:text-ivory',
}

/** PF / Button: pill with label + diagonal arrow. */
export function Button({ children, variant = 'primary', to, href, onClick, className = '' }: ButtonProps) {
  const cls = `group inline-flex shrink-0 items-center gap-2.5 rounded-full py-[15px] pr-5 pl-6 text-[13px] leading-none font-semibold tracking-[0.04em] uppercase transition-colors duration-200 ${styles[variant]} ${className}`
  const arrow = (
    <span className="relative size-4 shrink-0" aria-hidden="true">
      <img
        src={variant === 'outline' || variant === 'light' ? arrowNavy : arrowWhite}
        alt=""
        width={16}
        height={16}
        className="absolute inset-0 size-4 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-0"
      />
      <img
        src={variant === 'outline-light' ? arrowNavy : arrowWhite}
        alt=""
        width={16}
        height={16}
        className="absolute inset-0 size-4 opacity-0 transition-[opacity,transform] duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
      />
    </span>
  )
  const content = (
    <>
      {children}
      {arrow}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick}>
        {content}
      </Link>
    )
  }
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {content}
    </button>
  )
}
