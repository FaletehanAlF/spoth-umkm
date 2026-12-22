import { useEffect, useState } from 'react'

export function LoadingMark() {
  return (
    <div className="loading-mark">
      <div className="loading-brand">
        <div className="loading-logo">
          <img src="/spoth-umkm-logo.png" width="220" height="220" alt="" />
        </div>
        <strong>spoth<span>.</span>umkm</strong>
      </div>
      <div className="loading-bar"><span /></div>
      <p>Menyiapkan lapak usaha Anda</p>
    </div>
  )
}

export function LoadingScreen({ onDone }: { onDone: () => void }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Panel naik ke atas selama 700ms, jadi konten baru dilepas setelahnya.
    const exit = window.setTimeout(() => setLeaving(true), reduced ? 120 : 1000)
    const done = window.setTimeout(onDone, reduced ? 240 : 1700)

    return () => {
      window.clearTimeout(exit)
      window.clearTimeout(done)
      document.body.style.overflow = previousOverflow
    }
  }, [onDone])

  return (
    <div className={`loading-screen${leaving ? ' is-leaving' : ''}`} role="status" aria-label="Memuat halaman">
      <div className="loading-panel">
        <LoadingMark />
      </div>
    </div>
  )
}
