import type { IncomingMessage, ServerResponse } from 'node:http'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { articles, type Article } from './src/articles.js'

const pageRoutes = ['/', '/cara-kerja', '/pembuat-web', '/kontak', '/artikel', '/demo', '/pertanyaan-umum', '/500']

function missingPageStatus(): Plugin {
  const check = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const pathname = (req.url ?? '').split('?')[0].replace(/\/$/, '') || '/'
    const isAsset = pathname.startsWith('/@') || pathname.startsWith('/src/') || pathname.includes('.')
    const articleSlug = pathname.startsWith('/artikel/') ? pathname.split('/')[2] : undefined
    const isArticle = articleSlug !== undefined && articles.some((item: Article) => item.slug === articleSlug)
    if (isAsset || pageRoutes.includes(pathname) || isArticle || !req.headers.accept?.includes('text/html')) {
      next()
      return
    }

    const end = res.end.bind(res)
    res.end = ((...args: Parameters<typeof res.end>) => {
      res.statusCode = 404
      return end(...args)
    }) as typeof res.end
    next()
  }

  return {
    name: 'missing-page-status',
    configureServer(server) {
      server.middlewares.use(check)
    },
    configurePreviewServer(server) {
      server.middlewares.use(check)
    },
  }
}

export default defineConfig({
  plugins: [react(), missingPageStatus()],
  server: {
    host: true,
  },
})
