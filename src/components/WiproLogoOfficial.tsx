type WiproLogoOfficialProps = {
  className?: string
  height?: number
}

/** Official Wipro primary logo (Wikimedia Commons). */
export function WiproLogoOfficial({
  className = '',
  height = 36,
}: WiproLogoOfficialProps) {
  return (
    <img
      src="/images/wipro-logo.svg"
      alt="Wipro"
      className={className}
      height={height}
      width="auto"
      style={{ display: 'block', maxWidth: '100%' }}
    />
  )
}
