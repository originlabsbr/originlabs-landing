import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
const app = await read('../src/App.tsx')
const copy = await read('../src/copy.ts')
const styles = await read('../src/styles.css')
const html = await read('../index.html')
const themeInit = await read('../public/theme-init.js')
const robots = await read('../public/robots.txt')
const sitemap = await read('../public/sitemap.xml')

const siteUrl = 'https://originlabs.lab.mateuseap.com/'

// Each locale block in copy.ts, split on the top-level locale keys.
const locales = {
  en: copy.slice(copy.indexOf('  en: {'), copy.indexOf("  'pt-BR': {")),
  'pt-BR': copy.slice(copy.indexOf("  'pt-BR': {"), copy.indexOf('  es: {')),
  es: copy.slice(copy.indexOf('  es: {')),
}

const requiredCopy = [
  'Build', "what's next.", 'Same curiosity. Bigger possibilities.', 'Product engineering',
  'AI systems', 'Platforms and infrastructure', 'Data and automation', 'Ideas', 'Engineering',
  'Real impact', 'Capô Aberto', 'Live', 'Vehicle history reports built to make used-car decisions clearer.',
  'More work will appear here as it ships.', 'Have something worth building?',
]

const translatedCopy = [
  'Pular para o conteúdo', 'Navegação principal', 'o que vem a seguir.', 'Engenharia de produtos',
  'Sistemas de IA', 'No ar', 'Privacidade (em breve)', 'Sistema orbital da Origin Labs',
  'Saltar al contenido', 'Navegación principal', 'lo que sigue.', 'Ingeniería de productos',
  'En línea', 'Privacidad (próximamente)', 'Sistema orbital de Origin Labs',
]

test('renders required landing content, sections, and the real showcase', () => {
  for (const text of requiredCopy) assert.ok(copy.includes(text), `Missing copy: ${text}`)
  assert.ok(app.includes('CNPJ 68.033.263/0001-30'))
  for (const id of ['capabilities', 'approach', 'work', 'contact']) assert.ok(app.includes(`id="${id}"`), `Missing section: ${id}`)
  assert.ok(app.includes("const workUrl = 'https://capoaberto.com.br'"))
  assert.doesNotMatch(app, /mailto:/)
})

test('keeps every locale complete and in sync', () => {
  assert.match(copy, /export const languages = \['en', 'pt-BR', 'es'\] as const/)
  for (const text of translatedCopy) assert.ok(copy.includes(text), `Missing translation: ${text}`)
  const keyList = (block) => [...block.matchAll(/^ {4}(\w+):/gm)].map((match) => match[1])
  assert.deepEqual(keyList(locales['pt-BR']), keyList(locales.en))
  assert.deepEqual(keyList(locales.es), keyList(locales.en))
  const valueCount = (block) => (block.match(/'[^']+'|"[^"]+"/g) ?? []).length
  assert.ok(Math.abs(valueCount(locales['pt-BR']) - valueCount(locales.en)) <= 2)
  assert.ok(Math.abs(valueCount(locales.es) - valueCount(locales.en)) <= 2)
  assert.match(app, /aria-current=\{language === value \? 'true' : undefined\}/)
  assert.match(app, /value === 'pt-BR' \? 'PT' : value\.toUpperCase\(\)/)
  assert.match(app, /document\.documentElement\.lang = language/)
  assert.match(app, /localStorage\.getItem\(languageStorageKey\)/)
  assert.match(app, /localStorage\.setItem\(languageStorageKey, value\)/)
  assert.match(html, /<html lang="en">/)
})

test('persists an accessible theme that resolves stored, then system, then light', () => {
  assert.match(app, /const themeStorageKey = 'originlabs-theme'/)
  assert.match(app, /localStorage\.setItem\(themeStorageKey, nextTheme\)/)
  assert.match(app, /document\.documentElement\.dataset\.theme = theme/)
  assert.match(app, /aria-label=\{copy\.switchTheme\[nextTheme\]\}/)
  assert.match(app, /className="theme-toggle"/)
  assert.match(styles, /:root\[data-theme="light"\]/)
  assert.match(html, /<script src="\/theme-init\.js"><\/script>/)
  assert.ok(html.indexOf('theme-init.js') < html.indexOf('/src/main.tsx'))
  assert.match(themeInit, /originlabs-theme/)
  assert.match(themeInit, /prefers-color-scheme: dark/)
  assert.match(themeInit, /var theme = 'light'/)
  assert.match(themeInit, /try \{/)
  assert.match(html, /<meta name="color-scheme" content="light dark" \/>/)
  assert.match(html, /<meta name="theme-color" media="\(prefers-color-scheme: light\)"/)
  assert.match(html, /<meta name="theme-color" media="\(prefers-color-scheme: dark\)"/)
})

test('ships SEO tags and crawl files for the current domain', () => {
  assert.match(html, /<title>Origin Labs \| Brazilian software house<\/title>/)
  assert.match(html, /<meta name="description" content="Origin Labs is a Brazilian software house/)
  assert.ok(html.includes(`<link rel="canonical" href="${siteUrl}" />`))
  assert.ok(html.includes(`<meta property="og:url" content="${siteUrl}" />`))
  for (const tag of ['og:title', 'og:description', 'og:image', 'twitter:card', 'twitter:title', 'twitter:image']) assert.ok(html.includes(tag), `Missing ${tag}`)
  assert.match(html, /application\/ld\+json/)
  assert.ok(sitemap.includes(`<loc>${siteUrl}</loc>`))
  assert.ok(robots.includes('Sitemap: https://originlabs.lab.mateuseap.com/sitemap.xml'))
  for (const file of [app, copy, html, sitemap, robots]) assert.doesNotMatch(file, /originlabsbr\.com/)
})

test('provides core accessibility and motion contracts', () => {
  assert.match(app, /className="skip-link" href="#main"/)
  assert.match(app, /<main id="main">/)
  assert.match(app, /<nav className="main-nav" aria-label=\{copy\.primaryNavigation\}>/)
  assert.match(app, /role="img" aria-labelledby="orbit-title orbit-description"/)
  assert.equal((app.match(/<h1\b/g) ?? []).length, 1)
  assert.match(app, /new IntersectionObserver/)
  assert.match(styles, /:focus-visible/)
  assert.match(styles, /min-height: 40px/)
  assert.match(styles, /prefers-reduced-motion: reduce/)
  assert.match(app, /prefers-reduced-motion: reduce/)
})

test('reveal never hides on-screen content and survives remounts', async () => {
  const reveal = await read('../src/reveal.ts')
  assert.match(app, /useEffect\(\(\) => startReveal\(\), \[\]\)/)
  assert.doesNotMatch(reveal + app, /rootMargin: '0px 0px -/, 'a negative bottom rootMargin leaves elements invisible on screen')
  assert.match(reveal, /threshold: 0 \}/)
  assert.match(reveal, /new MutationObserver/, 'cards remounted after a language switch must be observed')
  assert.match(reveal, /prefers-reduced-motion: reduce/)
  assert.match(reveal, /beforeprint/)
  assert.doesNotMatch(styles, /^\.reveal \{ opacity: 0/m, 'the hidden state must be scoped to html.reveal-on')
  assert.match(styles, /html\.reveal-on \.reveal \{ opacity: 0/)
})
