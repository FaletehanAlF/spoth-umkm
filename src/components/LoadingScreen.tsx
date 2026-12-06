import { useEffect, useState } from 'react'

export function LoadingMark() {
  return (
    <>
      <div className="loading-brand">
        <div className="loading-logo">
          <img src="/spoth-umkm-logo.png" width="220" height="220" alt="" />
        </div>
        <strong>spoth<span>.</span>umkm</strong>
      </div>
      <div className="loading-bar"><span /></div>
      <p>Menyiapkan lapak usaha Anda</p>
    </>
  )
}

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const exit = window.setTimeout(() => setLeaving(true), reduced ? 300 : 1000)
    const done = window.setTimeout(onDone, reduced ? 400 : 1400)
    return () => {
      window.clearTimeout(exit)
      window.clearTimeout(done)
    }
  }, [onDone])

  return (
    <div className={`loading-screen${leaving ? ' is-leaving' : ''}`} role="status" aria-label="Memuat halaman">
      <LoadingMark />
    </div>
  )
}
