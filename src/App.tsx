import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { About } from './components/About'
import { ArticlePage } from './components/ArticlePage'
import { BlogPage } from './components/BlogPage'
import { ContactPage } from './components/ContactPage'
import { DemoPage } from './components/DemoPage'
import { FaqPage } from './components/FaqPage'
import { Features } from './components/Features'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { HowItWorks } from './components/HowItWorks'
import { LoadingMark, LoadingScreen } from './components/LoadingScreen'
import { NotFound } from './components/NotFound'
import { ServerError } from './components/ServerError'
import { Stats } from './components/Stats'
import { Testimonials } from './components/Testimonials'
import { TrustedBy } from './components/TrustedBy'
import { getRoute } from './routes'
import { scrollToTarget, startSmoothScroll, stopSmoothScroll } from './smoothScroll'
import 'lenis/dist/lenis.css'
import './index.css'

const MakerPage = lazy(() => import('./components/MakerPage').then((module) => ({ default: module.MakerPage })))

function PageFallback() {
  return (
    <div className="loading-screen" role="status" aria-label="Memuat halaman">
      <div className="loading-panel">
        <LoadingMark />
      </div>
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState(getRoute)
  const [loading, setLoading] = useState(true)
  const [nav, setNav] = useState(0)
  const finishLoading = useCallback(() => setLoading(false), [])

  useEffect(() => {
    if (loading) return undefined
    startSmoothScroll()
    return stopSmoothScroll
  }, [loading])

  useEffect(() => {
    const onPopState = () => {
      setRoute(getRoute())
      setNav((value) => value + 1)
      if (window.location.hash) {
        const id = window.location.hash.slice(1)
        window.setTimeout(() => scrollToTarget(`#${id}`, { offset: -88 }), 60)
      } else {
        scrollToTarget(0, { immediate: true })
      }
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  return (
    <>
      {loading && <LoadingScreen onDone={finishLoading} />}
      <a className="skip-link" href="#main">Lewati ke konten utama</a>
      <Header />
      <main id="main">
        {route === 'home' && (
          <>
            <Hero />
            <TrustedBy />
            <Stats />
            <About />
            <Features />
            <Testimonials />
          </>
        )}
        {route === 'contact' && <ContactPage />}
        {route === 'how-it-works' && <HowItWorks />}
        {route === 'maker' && (
          <Suspense fallback={<PageFallback />}>
            <MakerPage />
          </Suspense>
        )}
        {route === 'blog' && <BlogPage />}
        {route === 'demo' && <DemoPage />}
        {route === 'faq' && <FaqPage />}
        {route === 'article' && <ArticlePage key={nav} />}
        {route === 'server-error' && <ServerError />}
        {route === 'not-found' && <NotFound />}
      </main>
      <Footer />
    </>
  )
}
