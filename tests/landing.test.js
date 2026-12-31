import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import vm from 'node:vm'
import { themeInitScript } from '@originlabsbr/halora/theme'
import { pages } from '../prerender.ts'

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')
const app = await read('../src/App.tsx')
const copy = await read('../src/copy.ts')
const styles = await read('../src/styles.css')
const worlds = await read('../src/worlds.tsx')
const worldStyles = await read('../src/worlds.css')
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
  'Licitação na Mão', 'In closed test', 'The open public tenders that serve each company in Brazil.', 'Visit Licitação na Mão',
  'Halden', 'Being built', 'One place to command the coding agents of your own computers.', 'Meet Halden',
  'Built with Halora', 'Have something worth building?',
]

const translatedCopy = [
  'Pular para o conteúdo', 'Navegação principal', 'o que vem a seguir.', 'Engenharia de produtos',
  'Sistemas de IA', 'No ar', 'Privacidade (em breve)', 'Sistema orbital da Origin Labs',
  'Saltar al contenido', 'Navegación principal', 'lo que sigue.', 'Ingeniería de productos',
  'En línea', 'Privacidad (próximamente)', 'Sistema orbital de Origin Labs',
  'O design system aberto da Origin Labs.', 'Conheça o Halora', 'Ver no GitHub', 'Produtos no ar: Capô Aberto, Halora e Bem-casado', 'Feito com Halora',
  'Um mural privado de fotos e vídeos para cada casamento.', 'Visite o Bem-casado',
  'Em teste fechado', 'As licitações abertas que servem para cada empresa.', 'Visite o Licitação na Mão', 'En prueba cerrada', 'Visita Licitação na Mão',
  'Em construção', 'Conheça o Halden', 'En construcción', 'Conoce Halden',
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
  assert.ok(app.includes("url: 'https://usebemcasado.com.br'"))
  assert.ok(app.includes("url: 'https://gethalden.lab.mateuseap.com'"))
  assert.ok(app.includes("url: 'https://licitacaonamao.com.br'"))
  assert.doesNotMatch(app, /github\.com\/mateuseap\/licitacao/, 'the Licitação na Mão repository is private')
  assert.doesNotMatch(app, /github\.com\/mateuseap\/halden/, 'the Halden repositories are private')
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
    assert.deepEqual([...locale.matchAll(/ id: '(\w+)'/g)].map((match) => match[1]), ['capo', 'halden', 'bem', 'licita', 'halora'], 'the five projects, in the same order')
    assert.match(locale, /value: 3, label: /, 'three live products: Halden is still being built, and Licitação na Mão is in closed test')
  }
  assert.ok(Math.abs(valueCount(locales.es) - valueCount(locales.en)) <= 2)
  assert.match(app, /aria-current=\{language === value \? 'true' : undefined\}/)
  assert.match(app, /value === 'pt-BR' \? 'PT' : value\.toUpperCase\(\)/)
  assert.match(app, /document\.documentElement\.lang = language/)
  assert.match(main, /languageAt\(location\.pathname\)/)
  assert.match(main, /element\.style\.cssText = element\.dataset\.style/)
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
  assert.equal(themeInit.split('\n')[0], themeInitScript({ storageKey: 'originlabs-theme' }), 'public/theme-init.js must start with the output of themeInitScript')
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

test('gives each product a world and a scene of its own, finished for who does not want motion', () => {
  for (const id of ['capo', 'halden', 'bem', 'licita', 'halora']) {
    assert.ok(worldStyles.includes(`.world-${id}`) && worldStyles.includes(`.scene-${id}`), `Missing world: ${id}`)
    assert.ok(worlds.includes(`scene scene-${id}`), `Missing scene: ${id}`)
  }
  assert.match(worlds, /motionAllowed\(\) && 'IntersectionObserver' in window \? 'wait' : 'still'/)
  assert.match(worlds, /useState<'wait' \| 'play' \| 'still'>\('still'\)/, 'written finished in the HTML')
  // What hides a part of a scene must belong to the stage "wait", or it would stay hidden without motion.
  for (const [, selector] of worldStyles.matchAll(/^([^@\n{}]+)\{ opacity: 0; \}/gm)) assert.match(selector, /\[data-stage='wait'\]/, selector)
  assert.equal((worlds.match(/role="img" aria-label=\{label\}/g) ?? []).length, 4, 'four pictures with a description')
  assert.match(worlds, /role="group" aria-label=\{label\}/, 'and a board that the visitor changes')
  assert.doesNotMatch(worldStyles, /infinite/, 'a scene plays once and stays')
})

test('writes one page for each language, with its words and its head', async () => {
  const written = await pages(html)
  assert.deepEqual(Object.keys(written), ['/', '/pt/', '/es/'])
  for (const [path, language, title, words] of [['/', 'en', 'Brazilian software house', 'Have something worth building?'], ['/pt/', 'pt-BR', 'Empresa brasileira de software', 'Pular para o conteúdo'], ['/es/', 'es', 'Empresa brasileña de software', 'Saltar al contenido']]) {
    const page = written[path], url = siteUrl.slice(0, -1) + path
    assert.ok(page.includes(`<html lang="${language}">`), path)
    assert.ok(page.includes(`<title>Origin Labs | ${title}</title>`), path)
    assert.ok(page.includes(words), path)
    assert.doesNotMatch(page, / style="/, 'the CSP refuses it')
    assert.match(page, / data-style="--ha-i:1"/)
    assert.ok(page.includes(`<link rel="canonical" href="${url}" />`) && page.includes(`<meta property="og:url" content="${url}" />`), path)
    for (const other of ['en', 'pt-BR', 'es', 'x-default']) assert.ok(page.includes(`hreflang="${other}"`), `${path} ${other}`)
    assert.equal(page.match(/application\/ld\+json/g).length, 1)
    JSON.parse(/ld\+json">([\s\S]*?)<\/script>/.exec(page)[1])
    assert.equal(new Set(page.match(/(?<=og:locale(:alternate)?" content=")\w+/g)).size, 3)
  }
})

test('takes who chose a language to its address before the first paint, and nobody else', () => {
  const open = (stored, pathname = '/') => {
    let gone
    const root = { setAttribute() {}, style: {}, classList: { add() {} } }
    vm.runInNewContext(themeInit, { window: {}, document: { documentElement: root }, matchMedia: () => ({ matches: false }), localStorage: { getItem: (key) => (key === 'originlabs-language' ? stored : null) }, location: { pathname, search: '', hash: '#work', replace: (to) => { gone = to } } })
    return gone
  }
  assert.equal(open('pt-BR'), '/pt/#work')
  assert.equal(open('es'), '/es/#work')
  assert.equal(open('en'), undefined)
  assert.equal(open(null), undefined)
  assert.equal(open('es', '/pt/'), undefined, 'the address wins')
})

test('has crawl files with the three addresses and only what the page says', async () => {
  const llms = await read('../public/llms.txt')
  for (const path of ['', 'pt/', 'es/']) assert.ok(sitemap.includes(`<loc>${siteUrl}${path}</loc>`) && llms.includes(`(${siteUrl}${path})`), path)
  const lines = [...llms.matchAll(/^- \[.+?\]\((\S+)\) \(.+?\): (.+)$/gm)]
  assert.equal(lines.length, 5)
  for (const [, url, sentence] of lines) assert.ok(app.includes(url) && locales.en.includes(sentence), sentence)
  const nginx = await read('../docker/nginx.conf')
  assert.match(nginx, /try_files \$uri \$uri\/index\.html =404;/)
  assert.match(nginx, /absolute_redirect off;/)
})
