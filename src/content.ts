export const links = {
  apk: 'https://github.com/FaletehanAlF/Spoth-UMKM-Frontend/releases/download/v1.0.0/spoth-umkm-1.0.0.apk',
  release: 'https://github.com/FaletehanAlF/Spoth-UMKM-Frontend/releases/latest',
  repo: 'https://github.com/FaletehanAlF/Spoth-UMKM-Frontend',
  backend: 'https://github.com/FaletehanAlF/Spoth-UMKM-Backend',
  issues: 'https://github.com/FaletehanAlF/Spoth-UMKM-Frontend/issues/new',
  maker: 'https://github.com/FaletehanAlF',
  linkedin: 'https://www.linkedin.com/in/falen-dev',
  instagram: 'https://www.instagram.com/faalen_portofolio/?hl=en',

  whatsapp: 'https://wa.me/6281219010664',

  demoTenant: 'https://youtube.com/shorts/asXFhp6Clo0?si=fpTV6qRNsdcXDeh9',
  demoOwner: 'https://youtu.be/G4s-2eZ3sZY',
}

export type IconName =
  | 'search'
  | 'calendar'
  | 'wallet'
  | 'qr'
  | 'chat'
  | 'users'
  | 'shield'
  | 'download'
  | 'pin'
  | 'github'
  | 'linkedin'
  | 'instagram'

  | 'whatsapp'
  | 'arrow'
  | 'menu'
  | 'close'
  | 'check'
  | 'plus'
  | 'play'

export type Role = 'tenant' | 'owner'

export const features: {
  icon: IconName
  title: string
  description: string
  role: Role
}[] = [
  {
    icon: 'search',
    title: 'Temukan lapak',
    description:
      'Cari berdasarkan kata kunci, kategori, kecamatan, rentang harga, dan durasi. Hasilnya bisa diurutkan.',
    role: 'tenant',
  },
  {
    icon: 'pin',
    title: 'Detail yang lengkap',
    description:
      'Foto, deskripsi, harga, alamat, peta, dan jadwal yang sudah terpakai tampil di satu halaman.',
    role: 'tenant',
  },
  {
    icon: 'wallet',
    title: 'Biaya sebelum pesan',
    description:
      'Ada pratinjau biaya sebelum pesanan dikirim. Pembayaran lewat Midtrans Snap tanpa keluar aplikasi.',
    role: 'tenant',
  },
  {
    icon: 'qr',
    title: 'E-Pass setelah lunas',
    description:
      'Kode booking dan QR terbit otomatis saat status pesanan lunas, lengkap dengan riwayat penyewaan.',
    role: 'tenant',
  },
  {
    icon: 'users',
    title: 'Kelola tempat',
    description:
      'Tambah, ubah, dan hapus lapak beserta 1 sampai 6 foto, kategori, alamat, kecamatan, dan titik peta.',
    role: 'owner',
  },
  {
    icon: 'calendar',
    title: 'Atur paket harga',
    description:
      'Pemilik bisa menentukan paket mingguan dan atau bulanan, lalu melihat pesanan yang masuk.',
    role: 'owner',
  },
  {
    icon: 'shield',
    title: 'Dashboard pemilik',
    description:
      'Jumlah tempat, pesanan menunggu, pesanan lunas, pendapatan, dan grafik enam bulan terakhir.',
    role: 'owner',
  },
  {
    icon: 'chat',
    title: 'Chat yang tersimpan',
    description:
      'Bicara dengan penyewa, blokir kontak, dan bersihkan riwayat percakapan bila perlu.',
    role: 'owner',
  },
]

export const testimonials: {
  name: string
  handle: string
  quote: string
  role: string
  photo: string
  kind: Role
}[] = [
  {
    name: 'Rizky Pratama',
    handle: '@rizky.jualan',
    quote:
      'Sewa harian, mingguan, atau bulanan. Saya tidak perlu kontrak panjang hanya untuk memakai lapak beberapa minggu.',
    role: 'Penyewa lapak',
    photo: '/testimonials/tenant-1.jpg',
    kind: 'tenant',
  },
  {
    name: 'Dinda Ayu',
    handle: '@dindakuliner',
    quote:
      'Harga, fasilitas, dan jadwal yang sudah terpakai tampil di satu halaman. Saya tidak perlu bertanya satu per satu.',
    role: 'Penyewa lapak',
    photo: '/testimonials/tenant-2.jpg',
    kind: 'tenant',
  },
  {
    name: 'Bagas Wicaksono',
    handle: '@bagas.w',
    quote:
      'Setelah lunas, E-Pass berisi kode booking dan QR langsung muncul. Bukti sewa tidak hilang di riwayat chat.',
    role: 'Penyewa lapak',
    photo: '/testimonials/tenant-3.jpg',
    kind: 'tenant',
  },
  {
    name: 'Nadia Sari',
    handle: '@nadiasari',
    quote:
      'Saya unggah foto lapak, harga mingguan dan bulanan. Pesanan yang masuk langsung terlihat di dashboard.',
    role: 'Pemilik lapak',
    photo: '/testimonials/owner-1.jpg',
    kind: 'owner',
  },
  {
    name: 'Fajar Hidayat',
    handle: '@fajar.usaha',
    quote:
      'Biaya admin Rp2.000 per pesanan. Harga sewa tetap utuh milik pemilik, tanpa potongan tersembunyi.',
    role: 'Pemilik lapak',
    photo: '/testimonials/owner-2.jpg',
    kind: 'owner',
  },
  {
    name: 'Yuni Kartika',
    handle: '@yunikartika',
    quote:
      'Bahasa bisa diganti antara Indonesia dan Inggris tanpa login ulang, dan notifikasi pesanan datang realtime.',
    role: 'Penyewa dan pemilik',
    photo: '/testimonials/owner-3.jpg',
    kind: 'owner',
  },
]

export const stats = [
  {
    value: 56.14,
    decimals: 2,
    suffix: ' juta',
    label: 'unit UMKM di Indonesia',
    source: 'Kementerian UMKM, Peraturan Menteri UMKM Nomor 3 Tahun 2025',
  },
  {
    value: 59.64,
    decimals: 2,
    suffix: '%',
    label: 'sumbangan terhadap PDB nasional',
    source: 'Kementerian UMKM, Peraturan Menteri UMKM Nomor 3 Tahun 2025',
  },
]

export const socialItems: { label: string; icon: IconName; href: string }[] = [
  { label: 'LinkedIn', icon: 'linkedin', href: links.linkedin },
  { label: 'GitHub', icon: 'github', href: links.maker },
  { label: 'Instagram', icon: 'instagram', href: links.instagram },
  { label: 'WhatsApp', icon: 'whatsapp', href: links.whatsapp },
]
