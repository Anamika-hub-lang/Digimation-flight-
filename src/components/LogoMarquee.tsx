import type { CSSProperties } from 'react'
import { PARTNER_BRANDS, PartnerLogo, type PartnerBrand } from './BrandLogos'

type LogoMarqueeProps = {
  brands?: PartnerBrand[]
  speed?: number
}

export function LogoMarquee({
  brands = PARTNER_BRANDS,
  speed = 35,
}: LogoMarqueeProps) {
  const track = [...brands, ...brands]

  return (
    <div className="logo-marquee" aria-label="Industry partners">
      <div
        className="logo-marquee__track"
        style={{ '--marquee-duration': `${speed}s` } as CSSProperties}
      >
        {track.map((brand, i) => (
          <PartnerLogo key={`${brand}-${i}`} brand={brand} height={40} />
        ))}
      </div>
    </div>
  )
}
