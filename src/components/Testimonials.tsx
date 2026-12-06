import { testimonials } from '../content'
import { Reveal } from '../effects'
import { SkeletonPhoto } from './Skeleton'

function StoryCard({ item, hidden }: { item: (typeof testimonials)[number]; hidden: boolean }) {
  return (
    <figure className="story-card" aria-hidden={hidden ? 'true' : undefined}>
      <div className="story-card-top">
        <span className="story-stars" aria-label="5 dari 5 bintang">★★★★★</span>
        <span className="story-quote" aria-hidden="true">”</span>
      </div>
      <blockquote>{item.quote}</blockquote>
      <div className="story-person-row">
        <SkeletonPhoto className="story-avatar" src={item.photo} alt="" width={44} height={44} />
        <div className="story-person">
          <strong>{item.name}</strong>
          <span>{item.role} — {item.handle.replace('@', '')}</span>
        </div>
      </div>
    </figure>
  )
}

export function Testimonials() {
  const firstRow = testimonials.slice(0, 3)
  const secondRow = testimonials.slice(3)
  const loop = (items: typeof testimonials) => [...items, ...items, ...items, ...items]

  return (
    <section className="section section-voices" id="testimoni">
      <div className="shell voices-head">
        <Reveal direction="left">
          <p className="section-label">Cerita dari komunitas Spoth UMKM</p>
          <h2>Penyewa dan pemilik lapak bercerita.</h2>
          <p>
            Contoh testimoni di bawah mengilustrasikan alur sewa, pembayaran, dan pengelolaan lapak di aplikasi.
          </p>
        </Reveal>
      </div>
      <div className="voices-marquee" aria-label="Contoh cerita pengguna Spoth UMKM">
        <div className="voices-row">
          {loop(firstRow).map((item, index) => (
            <StoryCard item={item} hidden={index >= firstRow.length} key={`first-${index}-${item.name}`} />
          ))}
        </div>
        <div className="voices-row voices-row-reverse">
          {loop(secondRow).map((item, index) => (
            <StoryCard item={item} hidden={index >= secondRow.length} key={`second-${index}-${item.name}`} />
          ))}
        </div>
      </div>
    </section>
  )
}
