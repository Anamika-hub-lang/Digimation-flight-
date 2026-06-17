import type { CSSProperties } from 'react'

const LOGO_SRC = '/images/digimation-logo.png'

type LogoIconProps = {
  className?: string
  /** Height in px — width scales automatically */
  size?: number
}

export function LogoIcon({ className = '', size = 52 }: LogoIconProps) {
  const style: CSSProperties = {
    height: size,
    width: 'auto',
  }

  return (
    <img
      src={LOGO_SRC}
      alt=""
      className={`logo__icon logo__icon--digimation ${className}`.trim()}
      style={style}
      width={size}
      height={size}
      decoding="async"
    />
  )
}

type LogoProps = {
  name?: string
  /** Show only the mark, no wordmark */
  iconOnly?: boolean
  iconSize?: number
}

export function Logo({
  name = 'Digimation Flight',
  iconOnly = false,
  iconSize = 52,
}: LogoProps) {
  return (
    <span className="logo">
      <LogoIcon size={iconSize} />
      {!iconOnly && name ? <span className="logo__name">{name}</span> : null}
    </span>
  )
}
