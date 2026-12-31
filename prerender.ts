import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createServer } from 'vite'

// After the build: writes one page for each language, with its words and its head, so that who does not run scripts reads them.
const SITE = 'https://originlabs.lab.mateuseap.com'
const OG_LOCALES = { en: 'en_US', 'pt-BR': 'pt_BR', es: 'es_ES' }

const safe = (text: string) => text.replace(/[&<>"]/g, (letter) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[letter]!)
const swap = (page: string, what: RegExp, by: string) => { if (!what.test(page)) throw new Error(`The page has no ${what}`); return page.replace(what, () => by) }

/** From the built index.html, the page of each language by its address. */
export async function pages(built: string): Promise<Record<string, string>> {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } })
  try {
    const { written, languages, paths, translations } = await vite.ssrLoadModule('/src/written.tsx')
    const all = languages as (keyof typeof OG_LOCALES)[]
    const alternates = [...all.map((language) => [language, paths[language]]), ['x-default', '/']]
      .map(([language, path]) => `<link rel="alternate" hreflang="${language}" href="${SITE}${path}" />`).join('\n    ')
    return Object.fromEntries(all.map((language) => {
      const { pageTitle, metaDescription } = translations[language], url = SITE + paths[language]
      // The strict CSP refuses style written in the HTML: it travels as data-style, and main.tsx applies it before hydrating.
      let page = swap(built, /<div id="root"><\/div>/, `<div id="root">${written(language).replaceAll(' style="', ' data-style="')}</div>`)
      page = swap(page, /<html lang="en">/, `<html lang="${language}">`)
      page = swap(page, /<title>[^<]*<\/title>/, `<title>${safe(pageTitle)}</title>`)
      const set = (before: string, value: string) => { page = swap(page, new RegExp(`(?<=${before}=")[^"]*`), safe(value)) }
      set('<meta name="description" content', metaDescription)
      set('<link rel="canonical" href', url)
      set('<meta property="og:title" content', pageTitle)
      set('<meta property="og:description" content', metaDescription)
      set('<meta property="og:url" content', url)
      set('<meta name="twitter:title" content', pageTitle)
      set('<meta name="twitter:description" content', metaDescription)
      set('<meta property="og:locale" content', OG_LOCALES[language])
      all.filter((other) => other !== language).forEach((other, index) => {
        let seen = 0
        page = page.replace(/(?<=<meta property="og:locale:alternate" content=")[^"]*/g, (old) => (seen++ === index ? OG_LOCALES[other] : old))
      })
      page = swap(page, /(?<=<script type="application\/ld\+json">)[\s\S]*?(?=<\/script>)/, JSON.stringify({ ...JSON.parse(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/.exec(built)![1]), ...(language !== 'en' && { description: metaDescription }) }).replaceAll('<', '\\u003c'))
      page = swap(page, /<\/head>/, `  ${alternates}\n  </head>`)
      return [paths[language] as string, page]
    }))
  } finally { await vite.close() }
}

if (process.argv[1] === import.meta.filename) {
  for (const [path, page] of Object.entries(await pages(await readFile('dist/index.html', 'utf8')))) {
    await mkdir(`dist${path}`, { recursive: true })
    await writeFile(`dist${path}index.html`, page)
  }
}
