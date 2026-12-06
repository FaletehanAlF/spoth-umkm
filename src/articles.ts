export type Article = {
  slug: string
  category: string
  title: string
  excerpt: string
  description?: string[]
  image: string
  imageAlt: string
  author: string
  content: string[]
}

export const articles: Article[] = [
  {
    slug: 'solusi-digital-menemukan-menyewa-tempat-berjualan',
    category: 'Teknologi & UMKM',
    title: 'Solusi Digital untuk Menemukan dan Menyewa Tempat Berjualan di Kota Depok',
    excerpt:
      'Platform digital yang menghubungkan pemilik tempat dengan masyarakat yang membutuhkan lokasi untuk berjualan di Kota Depok.',
    description: [
      'SPOTH UMKM merupakan platform digital yang menghubungkan pemilik tempat dengan masyarakat yang membutuhkan lokasi untuk berjualan di Kota Depok.',
      'Melalui SPOTH UMKM, pengguna dapat menemukan berbagai pilihan tempat usaha, mulai dari teras rumah, halaman, kios, lapak, hingga booth untuk kegiatan berjualan.',
      'Proses pencarian, pemesanan, dan pembayaran dilakukan secara digital sehingga memudahkan pemilik tempat dalam menawarkan lokasi serta membantu penyewa mendapatkan tempat berjualan sesuai kebutuhan.',
    ],
    image: 'https://i.pinimg.com/736x/8b/6f/d1/8b6fd1da7cb3f0b7e9f7bceb5dd3a05d.jpg',
    imageAlt: 'Layar beranda aplikasi Spoth UMKM untuk mencari lapak',
    author: 'Tim Spoth UMKM',
    content: [],
  },
  {
    slug: 'mengelola-tempat-dan-foto-lapak',
    category: 'Panduan pemilik',
    title: 'Mengelola tempat dan foto lapak agar mudah ditemukan',
    excerpt:
      'Lengkapi foto, kategori, alamat, dan titik peta. Profil lapak yang rapi membantu penyewa memilih dengan yakin.',
    image: 'https://i.pinimg.com/1200x/7a/bf/41/7abf415a263904c693991d9a16bd17cf.jpg',
    imageAlt: 'Layar kelola tempat milik pemilik lapak',
    author: 'Tim Spoth UMKM',
    content: [
      'Pemilik lapak mengelola tempat langsung dari aplikasi. Data yang diisi akan tampil di halaman detail lapak yang dilihat calon penyewa.',
      '## Isi profil lapak dengan lengkap',
      'Tambah tempat baru, lalu isi nama, kategori, alamat, kecamatan, dan titik peta. Titik peta membantu penyewa melihat posisi lapak sebelum datang.',
      '## Unggah satu sampai enam foto',
      'Foto adalah bagian pertama yang dilihat penyewa. Unggah satu sampai enam foto dengan pencahayaan yang cukup dan sudut yang jelas. Foto pertama sebaiknya menunjukkan tampak depan lapak.',
      '> Profil yang lengkap membuat penyewa lebih yakin sebelum memesan.',
      '## Perbarui saat ada perubahan',
      'Harga, fasilitas, atau foto bisa diubah kapan saja. Pastikan informasi tetap sesuai kondisi lapak agar tidak menimbulkan pertanyaan saat penyewa datang.',
      '## Kelola lebih dari satu lapak',
      'Setiap tempat punya halaman dan jadwal sendiri. Semua tempat yang didaftarkan muncul di dashboard pemilik.',
    ],
  },
  {
    slug: 'pratinjau-biaya-dan-e-pass',
    category: 'Pembayaran',
    title: 'Pratinjau biaya dan E-Pass setelah pembayaran lunas',
    excerpt:
      'Biaya terlihat sebelum pesanan dikirim. Setelah lunas, kode booking dan QR terbit otomatis.',
    image: 'https://i.pinimg.com/1200x/5b/ca/a8/5bcaa8ca39eccd78711ed981b1b42238.jpg',
    imageAlt: 'Layar pembayaran berhasil dan E-Pass di aplikasi Spoth UMKM',
    author: 'Tim Spoth UMKM',
    content: [
      'Sebelum mengirim pesanan, penyewa melihat pratinjau biaya. Jumlah yang muncul sudah mencakup harga sewa dan biaya admin, sehingga tidak ada biaya tambahan yang mengejutkan.',
      '## Rincian biaya',
      'Biaya admin Rp2.000 per pesanan. Harga sewa tetap menjadi milik pemilik lapak tanpa potongan tersembunyi.',
      '## Pembayaran lewat Midtrans Snap',
      'Pembayaran diproses lewat Midtrans Snap tanpa keluar dari aplikasi. Status pesanan berubah setelah pembayaran dikonfirmasi.',
      '## E-Pass terbit otomatis',
      'Setelah pesanan lunas, kode booking dan QR E-Pass terbit otomatis. Bukti sewa tersimpan di riwayat penyewaan dan tidak hilang di riwayat chat.',
      '> E-Pass hanya terbit setelah status pesanan lunas.',
      '## Simpan bukti sewa',
      'Tunjukkan E-Pass saat datang ke lapak. Kalau perlu, buka kembali riwayat penyewaan untuk melihat kode booking dan QR.',
    ],
  },
  {
    slug: 'paket-harga-mingguan-dan-bulanan',
    category: 'Tips usaha',
    title: 'Menentukan paket harga mingguan dan bulanan',
    excerpt:
      'Atur harga sewa sesuai durasi. Jadwal yang sudah dipesan otomatis tertutup untuk tanggal bentrok.',
    image: 'https://i.pinimg.com/1200x/a6/4b/29/a64b29ed157355d25f2cd7e93944326b.jpg',
    imageAlt: 'Dashboard pemilik lapak dengan ringkasan usaha',
    author: 'Tim Spoth UMKM',
    content: [
      'Setiap lapak bisa punya paket harga mingguan dan bulanan. Pemilik menentukan sendiri nominalnya sesuai lokasi dan fasilitas.',
      '## Sesuaikan harga dengan durasi',
      'Harga mingguan cocok untuk pedagang yang berjualan beberapa hari. Harga bulanan biasanya lebih efisien untuk usaha yang menetap lebih lama.',
      '## Jadwal menutup otomatis',
      'Saat pesanan masuk, tanggal yang sudah dipesan tertutup untuk penyewa lain. Pesanan yang bentrok dengan jadwal aktif ditolak aplikasi.',
      '## Pantau dari dashboard',
      'Dashboard pemilik menampilkan jumlah tempat, pesanan menunggu, pesanan lunas, pendapatan, dan grafik enam bulan terakhir.',
      '> Harga sewa tetap utuh milik pemilik lapak.',
      '## Tinjau harga secara berkala',
      'Periksa pendapatan dan tingkat pemesanan setiap bulan. Kalau lapak sering penuh, pertimbangkan menyesuaikan harga pada periode berikutnya.',
    ],
  },
]

export function findArticle(slug: string) {
  return articles.find((article) => article.slug === slug)
}