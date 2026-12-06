import { ErrorPage } from './ErrorPage'

export function ServerError() {
  return (
    <ErrorPage
      src="/error-500.lottie"
      animationLabel="Animasi error 500"
      title="Server sedang bermasalah."
      description="Ada gangguan di sisi server. Coba muat ulang halaman beberapa saat lagi."
    />
  )
}