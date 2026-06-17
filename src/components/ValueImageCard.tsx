import type { ComponentType } from 'react'
import type { IconProps } from './icons'

export type ValueCardData = {
  title: string
  text: string
  img: string
  tag: string
  Icon: ComponentType<IconProps>
}

export function ValueImageCard({
  title,
  text,
  img,
  tag,
  Icon,
}: ValueCardData) {
  return (
    <article className="value-image-card">
      <div className="value-image-card__img">
        <img
          src={img}
          alt=""
          loading="lazy"
          onError={(e) => {
            const el = e.currentTarget
            el.onerror = null
            el.src =
              'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80'
          }}
        />
        <span className="value-image-card__tag">{tag}</span>
      </div>
      <div className="value-image-card__body">
        <div className="value-image-card__icon" aria-hidden="true">
          <Icon size={18} />
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  )
}
