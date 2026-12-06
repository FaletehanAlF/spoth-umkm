import { socialItems } from '../content'
import { Icon } from './Icon'
import Lanyard from './Lanyard'
import { goTo } from '../routes'

const skills = [
  'React dan TypeScript',
  'Antarmuka responsif',
  'Animasi dan interaksi',
  'Integrasi backend dan API',
]

export function MakerPage() {
  return (
    <div className="maker-page">
      <section className="maker-hero">
        <div className="shell maker-grid">
          <div className="maker-copy">
            <p className="section-label">Di balik Spoth UMKM</p>
            <h1>Pembuat app ini.</h1>
            <p className="maker-lead">
              Spoth UMKM dibangun sebagai bagian dari pengembangan aplikasi penyewaan lapak usaha.
              Saya mengerjakan tampilan, alur interaksi, dan penghubung ke layanan backend.
            </p>
            <div className="maker-id">
              <strong>Faletehan Al Farabi</strong>
              <span>SMK Taruna Bhakti Depok</span>
            </div>
            <div className="maker-skills">
              {skills.map((skill) => (
                <span key={skill}><Icon name="check" /> {skill}</span>
              ))}
            </div>
            <div className="maker-socials">
              {socialItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                >
                  <Icon name={item.icon} />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
            <div className="maker-actions">
              <button
                className="button button-glass"
                type="button"
                onClick={() => goTo('/kontak')}
              >
                <Icon name="chat" /> <span>Contact me</span>
              </button>
            </div>
          </div>
          <div className="maker-lanyard">
            <Lanyard
              frontImage="/lanyard-me.webp"
              backImage="/lanyard-wa-qr.webp"
              cardColor="#ffffff"
              imageFit="cover"
              orientation="portrait"
              finish="glossy"
              anchor="center"
              size={0.64}
              strapLength={0.55}
              metal="silver"
              strapColor="#1a120b"
              gravity={0.8}
              damping={0.55}
              breeze={0.45}
              intro
            />
          </div>
        </div>
      </section>
    </div>
  )
}
