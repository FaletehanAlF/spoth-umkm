import { useEffect, useRef, useState } from 'react'
import type { IconName } from '../content'
import { Reveal } from '../effects'
import { Icon } from './Icon'

type DemoItem = {
  role: string
  icon: IconName
  title: string
  description: string
  duration: string
  poster: string
  posterAlt: string
  src: string
}

const demos: DemoItem[] = [
  {
    role: 'Penyewa',
    icon: 'search',
    title: 'Alur penyewa',
    description:
      'Dari mencari lapak, memeriksa jadwal dan biaya, membayar, sampai E-Pass terbit setelah lunas.',
    duration: '2:21',
    poster: '/app/demo-penyewa.webp',
    posterAlt: 'Cuplikan video demo alur penyewa di aplikasi Spoth UMKM',
    src: 'https://res.cloudinary.com/bsu3p6yn/video/upload/v1798000323/spoth-umkm/demo/demo-penyewa.mp4',
  },
  {
    role: 'Pemilik',
    icon: 'users',
    title: 'Alur pemilik',
    description:
      'Mendaftarkan lapak dan foto, mengatur paket harga, memantau pesanan, sampai membalas penyewa.',
    duration: '3:25',
    poster: '/app/demo-pemilik.webp',
    posterAlt: 'Cuplikan video demo alur pemilik lapak di aplikasi Spoth UMKM',
    src: 'https://res.cloudinary.com/bsu3p6yn/video/upload/v1798000301/spoth-umkm/demo/demo-pemilik.mp4',
  },
]

function DemoModal({ demo, onClose }: { demo: DemoItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)

    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose])

  return (
    <div className="demo-modal" role="dialog" aria-modal="true" aria-label={`Video ${demo.title}`} onClick={onClose}>
      <div className="demo-modal-inner" onClick={(event) => event.stopPropagation()}>
        <button ref={closeRef} type="button" className="demo-modal-close" aria-label="Tutup video" onClick={onClose}>
          <Icon name="close" />
        </button>
        <video
          className="demo-modal-video"
          controls
          autoPlay
          playsInline
          preload="auto"
          poster={demo.poster}
        >
          <source src={demo.src} type="video/mp4" />
          Browser Anda tidak mendukung pemutaran video.
        </video>
        <p className="demo-modal-title">
          {demo.title} <span>·</span> Spoth UMKM
        </p>
      </div>
    </div>
  )
}

export function DemoPage() {
  const [active, setActive] = useState<DemoItem | null>(null)

  return (
    <div className="demo-page">
      <section className="demo-hero">
        <div className="shell">
          <Reveal>
            <p className="section-label">Demo aplikasi</p>
            <h1>Lihat langsung cara kerja Spoth UMKM.</h1>
            <p className="demo-hero-text">
              Dua video singkat memperlihatkan alur penyewa dan pemilik di dalam aplikasi. Pilih peran Anda, lalu putar videonya langsung di halaman ini.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="demo-grid-section">
        <div className="shell demo-grid">
          {demos.map((demo, index) => (
            <Reveal className="demo-card-wrap" direction="up" delay={index * 120} key={demo.title}>
              <article className="demo-card">
                <button
                  type="button"
                  className="demo-poster"
                  onClick={() => setActive(demo)}
                  aria-label={`Putar video ${demo.title} (${demo.duration})`}
                >
                  <img src={demo.poster} alt={demo.posterAlt} width={540} height={1230} loading="lazy" />
                  <span className="demo-play"><Icon name="play" /></span>
                  <span className="demo-duration">{demo.duration}</span>
                </button>
                <div className="demo-copy">
                  <span className="demo-role"><Icon name={demo.icon} /> {demo.role}</span>
                  <h2>{demo.title}</h2>
                  <p>{demo.description}</p>
                  <button type="button" className="demo-cta" onClick={() => setActive(demo)}>
                    Tonton video <Icon name="arrow" />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {active && <DemoModal demo={active} onClose={() => setActive(null)} />}
    </div>
  )
}
