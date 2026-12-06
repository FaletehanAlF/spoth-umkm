import { links } from '../content'
import type { IconName } from '../content'
import { Reveal } from '../effects'
import { Icon } from './Icon'

type DemoItem = {
  role: string
  icon: IconName
  title: string
  description: string
  poster: string
  posterAlt: string
  href: string
  videoId?: string
}

const demos: DemoItem[] = [
  {
    role: 'Penyewa',
    icon: 'search',
    title: 'Alur penyewa',
    description:
      'Dari mencari lapak, memeriksa jadwal dan biaya, membayar, sampai E-Pass terbit setelah lunas.',
    poster: '/app/penyewa.webp',
    posterAlt: 'Layar beranda aplikasi Spoth UMKM untuk mencari lapak',
    href: links.demoTenant,
    videoId: 'asXFhp6Clo0',
  },
  {
    role: 'Pemilik',
    icon: 'users',
    title: 'Alur pemilik',
    description:
      'Mendaftarkan lapak dan foto, mengatur paket harga, memantau pesanan, sampai membalas penyewa.',
    poster: '/app/dashboard.webp',
    posterAlt: 'Layar dashboard pemilik di aplikasi Spoth UMKM',
    href: links.demoOwner,
    videoId: 'G4s-2eZ3sZY',
  },
]

export function DemoPage() {
  return (
    <div className="demo-page">
      <section className="demo-hero">
        <div className="shell">
          <Reveal>
            <p className="section-label">Demo aplikasi</p>
            <h1>Lihat langsung cara kerja Spoth UMKM.</h1>
            <p className="demo-hero-text">
              Dua video singkat memperlihatkan alur penyewa dan pemilik di dalam aplikasi. Pilih peran Anda, lalu tonton di YouTube.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="demo-grid-section">
        <div className="shell demo-grid">
          {demos.map((demo, index) => (
            <Reveal className="demo-card-wrap" direction="up" delay={index * 120} key={demo.title}>
              <a
                className="demo-card"
                href={demo.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Tonton video ${demo.title} di YouTube`}
              >
                <div className="demo-poster">
                  <img
                    src={demo.poster}
                    alt={demo.posterAlt}
                    width={540}
                    height={1230}
                    loading="lazy"
                  />
                  {demo.videoId && (
                    <iframe
                      className="demo-video"
                      src={`https://www.youtube.com/embed/${demo.videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${demo.videoId}&playsinline=1&rel=0&modestbranding=1`}
                      title={`Video ${demo.title}`}
                      loading="lazy"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allow="autoplay; encrypted-media; picture-in-picture"
                    />
                  )}
                  <span className="demo-play">
                    <Icon name="play" />
                  </span>
                </div>
                <div className="demo-copy">
                  <span className="demo-role"><Icon name={demo.icon} /> {demo.role}</span>
                  <h2>{demo.title}</h2>
                  <p>{demo.description}</p>
                  <span className="demo-cta">Tonton di YouTube <Icon name="arrow" /></span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}