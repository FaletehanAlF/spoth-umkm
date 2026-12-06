import { stats } from '../content'
import { Counter, Reveal } from '../effects'

export function Stats() {
  return (
    <section className="facts" aria-label="Data UMKM Indonesia">
      <div className="shell facts-grid">
        {stats.map((stat) => (
          <Reveal className="fact" key={stat.label} direction="left">
            <strong>
              <Counter value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
            </strong>
            <p>{stat.label}</p>
            <small>{stat.source}</small>
          </Reveal>
        ))}
        <Reveal className="fact" delay={120} direction="right">
          <strong>Rp2.000</strong>
          <p>biaya admin per pesanan</p>
          <small>Harga sewa tetap utuh milik pemilik lapak</small>
        </Reveal>
      </div>
    </section>
  )
}
