type LogoProps = {
  className?: string
  height?: number
}

export function MicrosoftLogo({ className = '', height = 24 }: LogoProps) {
  return (
    <svg
      className={className}
      height={height}
      viewBox="0 0 23 23"
      aria-label="Microsoft"
      role="img"
    >
      <rect width="11" height="11" fill="#F25022" />
      <rect x="12" width="11" height="11" fill="#7FBA00" />
      <rect y="12" width="11" height="11" fill="#00A4EF" />
      <rect x="12" y="12" width="11" height="11" fill="#FFB900" />
    </svg>
  )
}

export function AmazonLogo({ className = '', height = 22 }: LogoProps) {
  return (
    <svg
      className={className}
      height={height}
      viewBox="0 0 96 30"
      aria-label="Amazon"
      role="img"
    >
      <path
        fill="#FF9900"
        d="M44.3 22.5c-5.1 3.8-12.5 5.8-18.9 5.8-8.9 0-16.9-3.3-22.9-8.8-.5-.4-.1-1 .5-.7 6.5 3.8 14.6 6.1 22.9 6.1 5.6 0 11.8-1.2 17.5-3.6.9-.4 1.6.6.9 1.2z"
      />
      <path
        fill="#FF9900"
        d="M46.2 20.8c-.7-.9-4.4-.4-6.1-.2-.5.1-.6-.4-.1-.7 3-2.1 7.9-1.5 8.5-.8.6.7-.2 5.6-3 7.9-.4.4-.9.2-.7-.3.7-1.7 2.2-5.4 1.4-5.9z"
      />
      <path
        fill="#232F3E"
        d="M32.5 4.5h-3.1v14.2h3.1V4.5zm8.2 0h-8.5v2.4h2.7v11.8h3.1V6.9h2.7V4.5zm11.2 7.4c0-2.5-1.4-4.6-4.8-4.6-3.1 0-5 2.1-5 4.9 0 3.2 2 5.1 5.2 5.1 2.1 0 3.6-.6 4.6-1.5v-2.6c-1 .8-2.2 1.3-3.9 1.3-1.5 0-2.5-.7-2.7-2.1h8.6V11.9zm-8.5-.8c.2-1.4 1.1-2.2 2.5-2.2 1.4 0 2.1.8 2.2 2.2h-4.7zm14.1-6.6h-3.1l-4.8 14.2h3.2l.8-2.4h4.9l.8 2.4h3.3l-4.1-14.2zm-4 8.7l1.6-4.6 1.6 4.6h-3.2zM18.2 4.5H8.9v2.4h3.5v11.8h3.1V6.9h2.7V4.5z"
      />
    </svg>
  )
}

export function GoogleMark({ className = '', height = 32 }: LogoProps) {
  return (
    <svg className={className} height={height} viewBox="0 0 48 48" aria-label="Google" role="img">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.6 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.5 16.1 18.9 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34.5 6.1 29.5 4 24 4 16 4 9.1 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.8-2 13.3-5.2l-6.6-5.4C29.2 36 26.5 37 24 37c-5.9 0-10.8-4-12.5-9.4l-6.6 5.1C9.1 39.7 16 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.3-3.3 5.8-6.3 7.3l6.6 5.4C38.8 37.1 44 31.2 44 24c0-1.3-.1-2.7-.4-3.5z" />
    </svg>
  )
}

export function MetaLogo({ className = '', height = 28 }: LogoProps) {
  return (
    <svg className={className} height={height} viewBox="0 0 100 20" aria-label="Meta" role="img">
      <path
        fill="#0081FB"
        d="M20 10c0-3.8-1.8-6.6-4.6-6.6-2.3 0-3.7 1.8-5.1 4.3C9 5.2 7.3 3.4 5.2 3.4 2.1 3.4 0 6.5 0 10s2.1 6.6 5.2 6.6c2.1 0 3.8-1.8 5.1-4.3 1.4 2.5 2.8 4.3 5.1 4.3C18.2 16.6 20 13.8 20 10zm-14.8 0c0-2.3.8-4 2-4 1.5 0 2.7 2.3 3.7 5.3-1 3-2.1 5.3-3.5 5.3-1.2 0-2.2-1.7-2.2-4zm9.3 4c-1.4 0-2.5-2.3-3.5-5.3 1-3 2.1-5.3 3.7-5.3 1.2 0 2 1.7 2 4s-.8 6.6-2.2 6.6z"
      />
      <text x="28" y="15" fill="#0081FB" fontFamily="Arial,sans-serif" fontSize="14" fontWeight="700">
        Meta
      </text>
    </svg>
  )
}

export function IBMLogo({ className = '', height = 28 }: LogoProps) {
  return (
    <svg className={className} height={height} viewBox="0 0 80 32" aria-label="IBM" role="img">
      <text x="0" y="26" fill="#006699" fontFamily="Arial Black, sans-serif" fontSize="28" fontWeight="900" letterSpacing="-2">
        IBM
      </text>
    </svg>
  )
}

export function WiproLogo({ className = '', height = 28 }: LogoProps) {
  return (
    <svg className={className} height={height} viewBox="0 0 100 32" aria-label="Wipro" role="img">
      <circle cx="14" cy="16" r="12" fill="#341B7A" />
      <circle cx="14" cy="16" r="6" fill="#5BB947" />
      <text x="32" y="22" fill="#341B7A" fontFamily="Arial,sans-serif" fontSize="18" fontWeight="700">
        wipro
      </text>
    </svg>
  )
}

export function RazorpayLogo({ className = '', height = 26 }: LogoProps) {
  return (
    <svg className={className} height={height} viewBox="0 0 140 32" aria-label="Razorpay" role="img">
      <path fill="#072654" d="M8 4h8l12 24h-8L14 12 8 28H0L8 4zm24 0h8v24h-8V4zm16 0h10c6 0 10 4 10 10s-4 10-10 10h-4l8 4h-6l-8-8V4zm8 16c3 0 4-2 4-6s-1-6-4-6h-2v12h2z" />
      <text x="70" y="22" fill="#072654" fontFamily="Arial,sans-serif" fontSize="16" fontWeight="700">
        Razorpay
      </text>
    </svg>
  )
}

export type PartnerBrand =
  | 'wipro'
  | 'google'
  | 'razorpay'
  | 'microsoft'
  | 'meta'
  | 'ibm'

export function PartnerLogo({
  brand,
  height = 36,
}: {
  brand: PartnerBrand
  height?: number
}) {
  const map = {
    wipro: WiproLogo,
    google: GoogleMark,
    razorpay: RazorpayLogo,
    microsoft: MicrosoftLogo,
    meta: MetaLogo,
    ibm: IBMLogo,
  }
  const Component = map[brand]
  return (
    <div className="partner-logo">
      <Component height={height} />
    </div>
  )
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  'wipro',
  'google',
  'razorpay',
  'microsoft',
  'meta',
  'ibm',
]
