import { articles } from '../articles'
import { goTo } from '../routes'
import { ArticleList } from './ArticleList'
import { Icon } from './Icon'
import { SkeletonPhoto } from './Skeleton'

export function BlogPage() {
  const featured = articles[0]
  if (!featured) return null

  const rest = articles.slice(1, 5)

  return (
    <div className="blog-page">
      <div className="shell">
        <header className="blog-head">
          <p className="section-label">Artikel dan panduan</p>
          <h1>Cerita dan panduan seputar lapak usaha.</h1>
          <p>
            Pelajari cara menyewa, mengelola tempat, dan mengatur harga lapak. Semua panduan mengikuti alur yang ada di aplikasi Spoth UMKM.
          </p>
        </header>

        <div className="blog-layout">
          <a
            className="blog-feature"
            href={`/artikel/${featured.slug}`}
            onClick={(event) => { event.preventDefault(); goTo(`/artikel/${featured.slug}`) }}
          >
            <div className="blog-feature-media">
              <SkeletonPhoto
                src={featured.image}
                alt={featured.imageAlt}
                width={540}
                height={1230}
                eager
              />
            </div>
            <div className="blog-feature-meta">
              <span>{featured.category}</span>
            </div>
            <h2>{featured.title}</h2>
            <p>{featured.excerpt}</p>
            <div className="blog-feature-foot">
              <span>{featured.author}</span>
            </div>
            <span className="blog-feature-more">
              Baca artikel <Icon name="arrow" />
            </span>
          </a>

          <aside className="blog-side" aria-label="Artikel lainnya">
            <h2 className="blog-side-title">Artikel lainnya</h2>
            <ArticleList items={rest} />
          </aside>
        </div>
      </div>
    </div>
  )
}