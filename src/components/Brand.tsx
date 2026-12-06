import { goTo } from '../routes'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a
      className={`brand${light ? ' brand-light' : ''}`}
      href="/"
      aria-label="Spoth UMKM, kembali ke beranda"
      onClick={(event) => { event.preventDefault(); goTo('/') }}
    >
      <img src="/spoth-umkm-logo.png" width="40" height="40" alt="" />
      <span>
        spoth<span className="brand-dot">.</span>umkm
      </span>
    </a>
  )
}
