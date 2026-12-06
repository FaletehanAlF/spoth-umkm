import type { Article } from '../articles'
import { goTo } from '../routes'
import { SkeletonPhoto } from './Skeleton'

export function ArticleList({ items }: { items: Article[] }) {
  return (
    <div className="blog-side-list">
      {items.map((article) => (
        <a
          key={article.slug}
          className="blog-side-item"
          href={`/artikel/${article.slug}`}
          onClick={(event) => { event.preventDefault(); goTo(`/artikel/${article.slug}`) }}
        >
          <div className="blog-side-copy">
            <span className="blog-side-cat">{article.category}</span>
            <h3>{article.title}</h3>
            {article.excerpt && <p className="blog-side-excerpt">{article.excerpt}</p>}
          </div>
          <SkeletonPhoto
            className="blog-side-thumb"
            src={article.image}
            alt={article.imageAlt}
            width={320}
            height={214}
          />
        </a>
      ))}
    </div>
  )
}