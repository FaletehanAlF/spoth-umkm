import { memo, useMemo } from 'react'
import type { CSSProperties, ReactNode } from 'react'

export type LogoItem = {
  node?: ReactNode
  src?: string
  alt?: string
  ariaLabel?: string
  label?: string
  href?: string
}

type Props = {
  logos: LogoItem[]
  speed?: number
  logoHeight?: number
  gap?: number
  ariaLabel?: string
  className?: string
}

const REPEAT = 4

export const LogoLoop = memo(function LogoLoop({
  logos,
  speed = 70,
  logoHeight = 54,
  gap = 64,
  ariaLabel = 'Logo mitra',
  className,
}: Props) {
  const lists = useMemo(() => [0, 1].map((copy) => (
    <ul className="logoloop-list" key={copy} aria-hidden={copy === 1 ? true : undefined}>
      {Array.from({ length: REPEAT }, (_, group) => logos.map((item, index) => {
        const content = item.node ?? <img src={item.src} alt={item.alt ?? ''} height={logoHeight} loading="eager" />
        return (
          <li className="logoloop-item" key={`${copy}-${group}-${index}`}>
            {item.href ? (
              <a className="logoloop-link" href={item.href} target="_blank" rel="noreferrer" aria-label={item.ariaLabel ?? item.alt}>
                {content}
                {item.label && <span className="logoloop-label">{item.label}</span>}
              </a>
            ) : (
              <div className="logoloop-link" aria-label={item.ariaLabel ?? item.alt}>
                {content}
                {item.label && <span className="logoloop-label">{item.label}</span>}
              </div>
            )}
          </li>
        )
      }))}
    </ul>
  )), [logos, logoHeight])

  const duration = Math.max(20, (logos.length * REPEAT * 200) / speed)
  const style = {
    '--logoloop-height': `${logoHeight}px`,
    '--logoloop-gap': `${gap}px`,
    '--logoloop-duration': `${duration}s`,
  } as CSSProperties

  return (
    <div
      className={`logoloop ${className ?? ''}`.trim()}
      style={style}
      role="region"
      aria-label={ariaLabel}
    >
      <div className="logoloop-track">{lists}</div>
    </div>
  )
})

export default LogoLoop
