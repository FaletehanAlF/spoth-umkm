import { useEffect, useRef } from 'react'
import { DotLottie } from '@lottiefiles/dotlottie-web'

export function LottieBox({
  src,
  className = '',
  label,
}: {
  src: string
  className?: string
  label: string
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const controller = new AbortController()
    let player: DotLottie | undefined
    let cancelled = false

    fetch(src, { signal: controller.signal })
      .then((response) => response.arrayBuffer())
      .then((data) => {
        if (cancelled) return
        player = new DotLottie({
          canvas,
          data,
          autoplay: true,
          loop: true,
          backgroundColor: 'transparent',
        })
      })
      .catch(() => {})

    return () => {
      cancelled = true
      controller.abort()
      player?.destroy()
    }
  }, [src])

  return <canvas ref={canvasRef} className={className} role="img" aria-label={label} />
}