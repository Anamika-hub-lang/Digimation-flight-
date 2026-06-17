import { AmazonLogo, MicrosoftLogo } from './BrandLogos'

type PlacementBadgeProps = {
  company: 'microsoft' | 'amazon'
  className?: string
}

export function PlacementBadge({ company, className = '' }: PlacementBadgeProps) {
  const isMs = company === 'microsoft'
  return (
    <div className={`placement-badge ${className}`.trim()}>
      <span className="placement-badge__logo" aria-hidden="true">
        {isMs ? <MicrosoftLogo height={22} /> : <AmazonLogo height={20} />}
      </span>
      <span className="placement-badge__text">
        Placed at <strong>{isMs ? 'Microsoft' : 'Amazon'}</strong>
      </span>
    </div>
  )
}
