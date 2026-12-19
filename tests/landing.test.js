import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import { themeInitScript } from '@originlabsbr/halora/theme'

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
const app = await read('../src/App.tsx')
const copy = await read('../src/copy.ts')
const styles = await read('../src/styles.css')
const main = await read('../src/main.tsx')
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
  'Halora', 'The Origin Labs open design system.', 'Explore Halora', 'View on GitHub', 'Products live: Capô Aberto, Halora and Bem-casado',
  'Bem-casado', 'A private photo and video wall for each wedding.', 'Visit Bem-casado',
  'Built with Halora', 'Have something worth building?',
]

const translatedCopy = [
  'Pular para o conteúdo', 'Navegação principal', 'o que vem a seguir.', 'Engenharia de produtos',
  'Sistemas de IA', 'No ar', 'Privacidade (em breve)', 'Sistema orbital da Origin Labs',
  'Saltar al contenido', 'Navegación principal', 'lo que sigue.', 'Ingeniería de productos',
  'En línea', 'Privacidad (próximamente)', 'Sistema orbital de Origin Labs',
  'O design system aberto da Origin Labs.', 'Conheça o Halora', 'Ver no GitHub', 'Produtos no ar: Capô Aberto, Halora e Bem-casado', 'Feito com Halora',
  'Um mural privado de fotos e vídeos para cada casamento.', 'Visite o Bem-casado',
  'El sistema de diseño abierto de Origin Labs.', 'Explora Halora', 'Ver en GitHub', 'Productos en línea: Capô Aberto, Halora y Bem-casado', 'Hecho con Halora',
  'Un muro privado de fotos y videos para cada boda.', 'Visita Bem-casado',
]

test('renders required landing content, sections, and the real showcase', () => {
  for (const text of requiredCopy) assert.ok(copy.includes(text), `Missing copy: ${text}`)
  assert.ok(app.includes('CNPJ 68.033.263/0001-30'))
  for (const id of ['capabilities', 'approach', 'work', 'contact']) assert.ok(app.includes(`id="${id}"`), `Missing section: ${id}`)
  assert.ok(app.includes("url: 'https://capoaberto.com.br'"))
  assert.ok(app.includes("const haloraUrl = 'https://designsystem.lab.mateuseap.com'"))
  assert.ok(app.includes("sourceUrl: 'https://github.com/originlabsbr/halora'"))
  assert.ok(app.includes("url: 'https://bemcasado.lab.mateuseap.com'"))
  assert.doesNotMatch(app, /github\.com\/mateuseap\/bemcasado/, 'the Bem-casado repository is private')
  assert.doesNotMatch(copy, /More work will appear|Mais projetos aparecerão|Más proyectos aparecerán/, 'the placeholder line is no longer true')
  assert.ok(app.includes('href={haloraUrl}') && app.includes('{copy.builtWith}'), 'footer links to Halora')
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
  for (const locale of Object.values(locales)) {
    assert.equal((locale.match(/status: '/g) ?? []).length, 3, 'three projects per locale')
    assert.match(locale, /value: 3, label: /, 'three live products')
  }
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
  assert.match(app, /initTheme\(\{ storageKey: themeStorageKey, labels: \{ toLight: copy\.switchTheme\.light, toDark: copy\.switchTheme\.dark \} \}\)/)
  assert.match(app, /className="ha-icon-button ha-theme-toggle" data-ha-theme-toggle type="button"/)
  assert.doesNotMatch(app, /localStorage\.setItem\(themeStorageKey/, 'Halora owns theme persistence')
  for (const file of ['tokens.css', 'base.css', 'components/button.css', 'components/header.css', 'components/reveal.css']) assert.ok(main.includes(`'@originlabsbr/halora/${file}'`), `Missing Halora import: ${file}`)
  assert.ok(main.indexOf('@originlabsbr/halora/components/blocks.css') < main.indexOf("./styles.css"), 'Halora must load before local styles')
  assert.match(html, /<script src="\/theme-init\.js"><\/script>/)
  assert.ok(html.indexOf('theme-init.js') < html.indexOf('/src/main.tsx'))
  assert.equal(themeInit.trim(), themeInitScript({ storageKey: 'originlabs-theme' }), 'public/theme-init.js must be the output of themeInitScript')
  assert.match(themeInit, /originlabs-theme/)
  assert.match(themeInit, /prefers-color-scheme: dark/)
  assert.match(themeInit, /try\{/)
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
  assert.match(app, /className="ha-skip-link" href="#main"/)
  assert.match(app, /<main id="main">/)
  assert.match(app, /<nav className="ha-header__nav" aria-label=\{copy\.primaryNavigation\}>/)
  assert.match(app, /role="img" aria-labelledby="orbit-title orbit-description"/)
  assert.equal((app.match(/<h1\b/g) ?? []).length, 1)
  assert.match(app, /motionAllowed\(\)/)
  assert.match(app, /new IntersectionObserver/)
})

test('uses Halora for reveal, header and theme instead of local copies', async () => {
  assert.match(app, /useEffect\(\(\) => startReveal\(\), \[\]\)/)
  assert.match(app, /useEffect\(\(\) => initHeader\(\), \[language\]\)/)
  assert.match(app, /from '@originlabsbr\/halora\/reveal'/)
  await assert.rejects(read('../src/reveal.ts'), 'the local reveal module must stay deleted')
  assert.doesNotMatch(app, /data-reveal/)
  assert.match(app, /className="ha-header"/)
  assert.doesNotMatch(styles, /^\.(reveal|button|card|wrap|lights|site-header)\b/m, 'design code lives in Halora')
  assert.match(styles, /html\.ha-reveal-on \.report-row/, 'local hidden states must be scoped to Halora root flag')
  assert.doesNotMatch(styles, /^\.[\w-]+ \{ opacity: 0/m)
})

test('phone menu lists every nav link and the primary action in all languages', () => {
  assert.match(app, /data-ha-header-menu aria-controls="site-menu" aria-expanded="false" aria-label=\{copy\.menu\.open\} data-label-close=\{copy\.menu\.close\}/)
  assert.match(app, /<nav className="ha-header__panel" id="site-menu" aria-label=\{copy\.menu\.label\} hidden>/)
  assert.match(app, /className="ha-header__panel-actions"[\s\S]*?href="#contact">\{copy\.startConversation\}/)
  assert.equal((app.match(/navLinks\.map/g) ?? []).length, 2, 'the inline nav and the phone menu render the same list')
  for (const [name, block] of Object.entries(locales)) assert.match(block, /menu: \{ label: '[^']+', open: '[^']+', close: '[^']+' \}/, `${name} menu labels`)
})

test('scrolls to a deep link after the client render', () => {
  assert.match(app, /document\.getElementById\(id\)\?\.scrollIntoView\(\)/)
})
