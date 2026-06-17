import { StarIcon } from './icons'

export type ProgramCardData = {
  title: string
  meta: string
  rating: string
  img: string
  linkHref?: string
}

type ProgramCardProps = ProgramCardData & {
  variant?: 'carousel' | 'grid'
}

export function ProgramCard({
  title,
  meta,
  rating,
  img,
  linkHref = '#courses',
  variant = 'carousel',
}: ProgramCardProps) {
  return (
    <article
      className={`program-card${variant === 'grid' ? ' program-card--grid' : ''}`}
    >
      <div className="program-card__img">
        <img
          src={img}
          alt=""
          loading="lazy"
          onError={(e) => {
            const target = e.currentTarget
            target.onerror = null
            target.src =
              'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&q=80'
          }}
        />
      </div>
      <div className="program-card__body">
        <h3>{title}</h3>
        <div className="program-card__meta">
          <span>{meta}</span>
          <span className="program-card__rating">
            <StarIcon size={12} />
            {rating}
          </span>
        </div>
        <a href={linkHref} className="program-card__link">
          View Details
        </a>
      </div>
    </article>
  )
}
