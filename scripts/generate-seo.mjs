import { writeFileSync } from 'node:fs'

const siteUrl = process.argv[2]?.replace(/\/$/, '')
if (!siteUrl || !/^https:\/\//.test(siteUrl)) {
  console.error('Usage: npm run seo -- https://your-production-domain.example')
  process.exit(1)
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${siteUrl}/</loc></url>\n</urlset>\n`
writeFileSync('public/sitemap.xml', sitemap)

const index = await import('node:fs').then(({ readFileSync }) => readFileSync('index.html', 'utf8'))
const withoutOldCanonical = index.replace(/\s*<link rel="canonical"[^>]*>\s*/g, '\n')
let updated = withoutOldCanonical.replace('</head>', `    <link rel="canonical" href="${siteUrl}/" />\n    <meta property="og:url" content="${siteUrl}/" />\n  </head>`)
updated = updated
  .replace('content="/og-cover.png"', `content="${siteUrl}/og-cover.png"`)
  .replace('content="/og-cover.png"', `content="${siteUrl}/og-cover.png"`)
writeFileSync('index.html', updated)
console.log(`Generated canonical metadata and sitemap for ${siteUrl}`)
