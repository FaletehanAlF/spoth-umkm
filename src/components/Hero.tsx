import { links } from '../content'
import { Icon } from './Icon'
import SpecularButton from './SpecularButton'
import { Reveal } from '../effects'
import { SplitText } from './SplitText'
import { SkeletonPhoto } from './Skeleton'

const screens = [
  { src: '/app/penyewa.webp', alt: 'Beranda aplikasi Spoth UMKM untuk pencarian lapak' },
  { src: '/app/kelola.webp', alt: 'Halaman kelola tempat milik pemilik lapak' },
  { src: '/app/dashboard.webp', alt: 'Dashboard pemilik lapak dengan ringkasan usaha' },
]

export function Hero() {
  return (
    <section className="hero" id="beranda">
      <div className="shell hero-inner">
        <Reveal className="hero-copy">
          <p className="hero-place"><Icon name="pin" /> Khusus Kota Depok</p>
          <h1 className="hero-title">
            <SplitText
              className="hero-line"
              tag="span"
              display="block"
              text="Lapak usaha,"
              effect="rise"
              splitType="chars"
              trigger="load"
              delay={45}
              duration={1.1}
              staggerFrom="start"
              mask
              textAlign="center"
            />{' '}
            <SplitText
              className="hero-line accent-text"
              tag="span"
              display="block"
              text="tanpa kontrak panjang."
              effect="rise"
              splitType="chars"
              trigger="load"
              delay={35}
              duration={1.1}
              staggerFrom="start"
              mask
              textAlign="center"
            />
          </h1>
          <p className="hero-description">
            Cari tempat, cek jadwal, pesan, dan bayar dalam satu aplikasi. Pakai lapak sesuai kebutuhan usaha Anda, tanpa kontrak panjang.
          </p>
          <div className="hero-actions">
            <SpecularButton
              href={links.apk}
              download
              size="lg"
              radius={16}
              tint="#ffffff"
              tintOpacity={0.55}
              textColor="#1a120b"
              lineColor="#ffffff"
              baseColor="#1a120b"
              blur={10}
              idleIntensity={0.25}
              shineSize={14}
              shineFade={40}
              glow={0.3}
            >
              <Icon name="download" /> Unduh APK
            </SpecularButton>
            <a className="button button-glass" href="#fitur">
              <span>Lihat fitur</span>
            </a>
          </div>
        </Reveal>

        <Reveal className="hero-showcase" delay={140}>
          <div className="phone-stage">
            <div className="phone phone-left" aria-hidden="true">
              <SkeletonPhoto src={screens[0].src} alt="" width={540} height={1200} />
            </div>
            <div className="phone phone-right" aria-hidden="true">
              <SkeletonPhoto src={screens[2].src} alt="" width={540} height={1200} />
            </div>
            <div className="phone phone-center">
              <SkeletonPhoto src={screens[1].src} alt={screens[1].alt} width={540} height={1200} eager />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
