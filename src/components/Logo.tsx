interface LogoProps {
  className?: string
}

/** Logo All Fill Dev sebagai mask PNG, warnanya mengikuti `currentColor`. */
export function Logo({ className = '' }: LogoProps) {
  return <span aria-hidden="true" className={`logo-mask ${className}`} />
}
