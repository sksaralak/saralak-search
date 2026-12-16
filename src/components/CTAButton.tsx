import { Link } from 'react-router-dom'
import { brand } from '../content/site'
import { trackContactClick, trackLineClick } from './Analytics'

type CTAButtonProps = {
  children: string
  to: string
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  onClick?: () => void
  trackingSource?: string
}

export default function CTAButton({
  children,
  to,
  variant = 'primary',
  className = '',
  onClick,
  trackingSource = 'cta_button',
}: CTAButtonProps) {
  const styles = {
    primary:
      'bg-teal-900 text-white hover:bg-teal-800 border-teal-900 shadow-sm shadow-teal-950/10',
    secondary:
      'bg-white text-teal-950 hover:bg-teal-50 border-teal-200 shadow-sm shadow-teal-950/5',
    ghost: 'bg-transparent text-teal-950 hover:bg-teal-50 border-transparent',
  }

  const buttonClass = `inline-flex min-h-11 items-center justify-center rounded-md border px-5 py-2.5 text-center text-sm font-semibold leading-6 transition ${styles[variant]} ${className}`

  function handleClick() {
    if (to === brand.lineUrl) trackLineClick(trackingSource)
    if (to === '/contact') trackContactClick('contact_click', trackingSource)
    onClick?.()
  }

  if (/^https?:\/\//i.test(to)) {
    return (
      <a href={to} target="_blank" rel="noopener noreferrer" className={buttonClass} onClick={handleClick}>
        {children}
      </a>
    )
  }

  return (
    <Link to={to} onClick={handleClick} className={buttonClass}>
      {children}
    </Link>
  )
}
