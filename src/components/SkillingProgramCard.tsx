import type { SyntheticEvent } from 'react'
import { WiproLogoOfficial } from './WiproLogoOfficial'
import { ClockIcon, VideoIcon } from './icons'

export type SkillingProgramData = {
  title: string
  certifiedBy?: string
  duration: string
  /** Transparent PNG cutout (preferred) */
  img: string
  /** Fallback if PNG missing */
  imgFallback?: string
  linkHref?: string
}

function handleImgError(
  e: SyntheticEvent<HTMLImageElement>,
  fallback?: string,
) {
  const el = e.currentTarget
  if (fallback && !el.dataset.fallbackUsed) {
    el.dataset.fallbackUsed = '1'
    el.src = fallback
  }
}

export function SkillingProgramCard({
  title,
  certifiedBy = 'Wipro Certified',
  duration,
  img,
  imgFallback,
  linkHref = '#courses',
}: SkillingProgramData) {
  return (
    <article className="skilling-card">
      <div className="skilling-card__visual">
        <img
          className="skilling-card__person"
          src={img}
          alt=""
          loading="lazy"
          onError={(e) => handleImgError(e, imgFallback)}
        />
      </div>
      <div className="skilling-card__body">
        <p className="skilling-card__cert">{certifiedBy}</p>
        <div className="skilling-card__main">
          <div className="skilling-card__content">
            <h3>{title}</h3>
            <ul className="skilling-card__details">
              <li>
                <ClockIcon size={13} />
                <span>{duration}</span>
              </li>
              <li>
                <VideoIcon size={13} />
                <span>Live Classes</span>
              </li>
            </ul>
            <a href={linkHref} className="skilling-card__btn">
              Know More
            </a>
          </div>
          <div className="skilling-card__brand">
            <WiproLogoOfficial height={30} />
          </div>
        </div>
      </div>
    </article>
  )
}
