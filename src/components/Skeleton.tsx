import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

export function Skeleton({
  className = '',
  style,
  children,
}: {
  className?: string
  style?: CSSProperties
  children?: ReactNode
}) {
  return (
    <span className={`skeleton ${className}`} style={style} aria-hidden="true">
      {children}
    </span>
  )
}

export function SkeletonPhoto({
  src,
  alt,
  width,
  height,
  className = '',
  imgClassName = '',
  eager = false,
}: {
  src: string
  alt: string
  width: number
  height: number
  className?: string
  imgClassName?: string
  eager?: boolean
}) {
  const [loadedSrc, setLoadedSrc] = useState('')
  const [failedSrc, setFailedSrc] = useState('')

  const loaded = loadedSrc === src
  const failed = failedSrc === src
  const external = /^https?:\/\//i.test(src)

  return (
    <span className={`skeleton-photo ${className}`}>
      {!loaded && !failed && <Skeleton className="skeleton-photo-cover" />}
      <img
        key={src}
        className={`${imgClassName} ${loaded ? 'is-loaded' : ''} ${failed ? 'is-failed' : ''}`.trim()}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? undefined : 'lazy'}
        fetchPriority={eager ? 'high' : undefined}
        referrerPolicy={external ? 'no-referrer' : undefined}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setFailedSrc(src)}
      />
    </span>
  )
}