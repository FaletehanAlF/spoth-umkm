import { Reveal } from '../effects'

const points = [
  {
    number: '01',
    title: 'Visi',
    text: 'Teras ruko, halaman toko, kantin, dan area bazar bisa dipasarkan dengan jelas. Pelaku UMKM tidak perlu bertanya satu per satu soal harga dan ketersediaan.',
  },
  {
    number: '02',
    title: 'Misi',
    text: 'Informasi harga, fasilitas, dan jadwal tampil di satu tempat. Pembayaran, E-Pass, dan percakapan tercatat sehingga bukti sewa tidak hilang.',
  },
  {
    number: '03',
    title: 'Aturan',
    text: 'Sekali pesan maksimal 3 minggu atau 6 bulan. Foto lapak antara 1 sampai 6 berkas, maksimal 5 MB per foto.',
  },
]

export function About() {
  return (
    <section className="section section-about" id="tentang">
      <div className="shell about-grid">
        <Reveal className="about-intro" direction="left">
          <p className="section-label">Tentang & visi misi</p>
          <h2>Lapak yang menganggur, usaha yang butuh tempat.</h2>
          <p>
            Spoth UMKM mempertemukan pemilik lapak dengan pelaku UMKM dalam satu aplikasi. Pemilik memasarkan tempat beserta foto, harga, dan titik peta. Penyewa mencari, menyaring, memesan, lalu membayar tanpa keluar aplikasi.
          </p>
        </Reveal>
        <div className="about-list">
          {points.map((point, index) => (
            <Reveal key={point.title} delay={index * 80} direction="right">
              <div className="about-row">
                <span className="about-number">{point.number}</span>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
