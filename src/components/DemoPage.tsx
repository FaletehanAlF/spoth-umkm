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
  src: string
}

const demos: DemoItem[] = [
  {
    role: 'Penyewa',
    icon: 'search',
    title: 'Alur penyewa',
    description:
      'Dari mencari lapak, memeriksa jadwal dan biaya, membayar, sampai E-Pass terbit setelah lunas.',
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
    poster: '/app/demo-pemilik.webp',
    posterAlt: 'Cuplikan video demo alur pemilik lapak di aplikasi Spoth UMKM',
    src: 'https://res.cloudinary.com/bsu3p6yn/video/upload/v1798000301/spoth-umkm/demo/demo-pemilik.mp4',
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
                <div className="demo-poster">
                  <video
                    className="demo-video"
                    controls
                    playsInline
                    preload="metadata"
                    poster={demo.poster}
                    aria-label={`Video ${demo.title} Spoth UMKM`}
                  >
                    <source src={demo.src} type="video/mp4" />
                    Browser Anda tidak mendukung pemutaran video. Unduh videonya di
                    {' '}
                    <a href={demo.src}>tautan ini</a>.
                  </video>
                </div>
                <div className="demo-copy">
                  <span className="demo-role"><Icon name={demo.icon} /> {demo.role}</span>
                  <h2>{demo.title}</h2>
                  <p>{demo.description}</p>
                  <a className="demo-cta" href={demo.src} target="_blank" rel="noreferrer">
                    Buka video di tab baru <Icon name="arrow" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  )
}
