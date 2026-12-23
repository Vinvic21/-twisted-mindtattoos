import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// Canonical URL, sitemap and share tags are added only when VITE_SITE_URL is set.
export default defineConfig(({ mode }) => {
  const url = (loadEnv(mode, process.cwd()).VITE_SITE_URL || '').replace(/\/$/, '')
  return {
    plugins: [react(), {
      name: 'seo',
      transformIndexHtml: () => url ? [
        { tag: 'link', attrs: { rel: 'canonical', href: url + '/' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:url', content: url + '/' }, injectTo: 'head' },
        { tag: 'meta', attrs: { property: 'og:image', content: url + '/images/mural.webp' }, injectTo: 'head' },
      ] : [],
      generateBundle() {
        this.emitFile({ type: 'asset', fileName: 'robots.txt',
          source: `User-agent: *\nAllow: /\n${url ? `Sitemap: ${url}/sitemap.xml\n` : ''}` })
        if (url) this.emitFile({ type: 'asset', fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${url}/</loc></url></urlset>` })
      },
    }],
  }
})
