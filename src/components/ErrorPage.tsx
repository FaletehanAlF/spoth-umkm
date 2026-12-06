import { goTo } from '../routes'
import { LottieBox } from './LottieBox'

type Props = {
  src: string
  animationLabel: string
  title: string
  description: string
}

export function ErrorPage({ src, animationLabel, title, description }: Props) {
  return (
    <div className="error-page">
      <div className="shell error-inner">
        <LottieBox src={src} className="error-animation" label={animationLabel} />
        <p className="error-eyebrow">Spoth UMKM</p>
        <h1>{title}</h1>
        <p className="error-text">{description}</p>
        <button className="button button-accent error-home" type="button" onClick={() => goTo('/')}>
          Kembali ke beranda
        </button>
      </div>
    </div>
  )
}