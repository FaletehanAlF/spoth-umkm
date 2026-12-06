import { useEffect } from 'react'
import { articles, findArticle } from '../articles'
import { getArticleSlug, goTo } from '../routes'
import { ArticleList } from './ArticleList'
import { Icon } from './Icon'
import { NotFound } from './NotFound'
import { SkeletonPhoto } from './Skeleton'

function renderBlock(block: string, index: number) {
  if (block.startsWith('## ')) return <h2 key={index}>{block.slice(3)}</h2>
  if (block.startsWith('> ')) return <blockquote key={index}>{block.slice(2)}</blockquote>
  return <p key={index}>{block}</p>
}

export function ArticlePage() {
  const article = findArticle(getArticleSlug())

  useEffect(() => {
    if (!article) return undefined
    const previous = document.title
    document.title = `${article.title} | Spoth UMKM`
    return () => {
      document.title = previous
    }
  }, [article])

  if (!article) return <NotFound />

  const others = articles.filter((item) => item.slug !== article.slug).slice(0, 4)

  return (
    <div className="article-page">
      <div className="shell">
        <nav className="article-crumbs" aria-label="Breadcrumb">
          <a href="/artikel" onClick={(event) => { event.preventDefault(); goTo('/artikel') }}>Artikel</a>
          <span aria-hidden="true">/</span>
          <span>{article.category}</span>
        </nav>

        <header className="article-head">
          <span className="article-cat">{article.category}</span>
          <h1>{article.title}</h1>
        </header>

        <figure className="article-cover">
          <SkeletonPhoto
            src={article.image}
            alt={article.imageAlt}
            width={540}
            height={1230}
            eager
          />
        </figure>

        <div className="article-layout">
          <article className="article-body">
            {article.description ? (
              article.description.map((paragraph, index) => (
                <p className="article-lead" key={`lead-${index}`}>{paragraph}</p>
              ))
            ) : (
              <p className="article-lead">{article.excerpt}</p>
            )}
            {article.content.map(renderBlock)}

            <div className="article-author">
              <img className="article-avatar" src="/spoth-umkm-logo.png" width="48" height="48" alt="" />
              <div>
                <strong>{article.author}</strong>
                <p>Menulis panduan penggunaan Spoth UMKM untuk penyewa dan pemilik lapak.</p>
              </div>
            </div>

            <a className="article-back" href="/artikel" onClick={(event) => { event.preventDefault(); goTo('/artikel') }}>
              <Icon name="arrow" /> Kembali ke artikel
            </a>
          </article>

          <aside className="article-side" aria-label="Artikel lainnya">
            <h2 className="blog-side-title">Artikel lainnya</h2>
            <ArticleList items={others} />
          </aside>
        </div>
      </div>
    </div>
  )
}