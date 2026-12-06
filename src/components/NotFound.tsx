import { ErrorPage } from './ErrorPage'

export function NotFound() {
  return (
    <ErrorPage
      src="/error-404.lottie"
      animationLabel="Animasi error 404"
      title="Halaman tidak ditemukan."
      description="Tautan mungkin sudah berubah atau halaman ini belum dibuat."
    />
  )
}