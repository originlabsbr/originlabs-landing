import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { initHeader } from '@originlabsbr/halora/header'
import { motionAllowed } from '@originlabsbr/halora/motion'
import { startReveal } from '@originlabsbr/halora/reveal'
import { initTheme } from '@originlabsbr/halora/theme'
import { languages, translations } from './copy'
import type { Copy, Language } from './copy'

const githubUrl = 'https://github.com/originlabsbr'
const haloraUrl = 'https://designsystem.lab.mateuseap.com'

// Project links are the same in every language; the labels come from copy.projects.
const projectLinks = [
  { url: 'https://capoaberto.com.br', host: 'capoaberto.com.br', color: 'var(--ha-accent)' },
  { url: haloraUrl, host: 'designsystem.lab.mateuseap.com', sourceUrl: 'https://github.com/originlabsbr/halora', color: 'var(--ha-glow)' },
  { url: 'https://bemcasado.lab.mateuseap.com', host: 'bemcasado.lab.mateuseap.com', color: '#d49a7b' },
] as const
const languageStorageKey = 'originlabs-language'
const themeStorageKey = 'originlabs-theme'

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(languageStorageKey)
    if (languages.includes(stored as Language)) return stored as Language
  } catch {}
  return 'en'
}

const navLinks = ['capabilities', 'approach', 'work', 'contact'] as const

const step = (index: number): CSSProperties => ({ '--ha-i': index }) as CSSProperties
const tint = (color: string): CSSProperties => ({ '--ha-cor': color }) as CSSProperties

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

const capabilityIcons: ReactNode[] = [
  <Icon key="product"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 5.5l-3 13" /></Icon>,
  <Icon key="ai"><path d="M12 3.5 13.9 9l5.6 1.9-5.6 1.9L12 18.5l-1.9-5.7L4.5 10.9 10.1 9z" /><path d="M18.5 3.5v3M17 5h3" /></Icon>,
  <Icon key="platform"><rect x="3.5" y="4" width="17" height="6" rx="2" /><rect x="3.5" y="14" width="17" height="6" rx="2" /><path d="M7.5 7h.01M7.5 17h.01" /></Icon>,
  <Icon key="data"><circle cx="6" cy="6" r="2.2" /><circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="12" r="2.2" /><path d="M8 6.6c4 .6 5 2.6 7.8 4.6M8 17.4c4-.6 5-2.6 7.8-4.6" /></Icon>,
]

function Logo() {
  return (
    <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />
      <ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(-30 16 16)" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="4.2" fill="var(--ha-accent)" />
    </svg>
  )
}

function Orbit({ copy }: { copy: Copy }) {
  return (
    <div className="orbit-stage">
      <svg className="orbit" viewBox="0 0 560 560" role="img" aria-labelledby="orbit-title orbit-description">
        <title id="orbit-title">{copy.orbitTitle}</title>
        <desc id="orbit-description">{copy.orbitDescription}</desc>
        <defs>
          <radialGradient id="orbit-core" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="var(--ha-accent-light)" />
            <stop offset="1" stopColor="var(--ha-accent)" />
          </radialGradient>
        </defs>
        <g className="orbit-grid" aria-hidden="true">
          <circle cx="280" cy="280" r="240" />
          <circle cx="280" cy="280" r="170" />
          <circle cx="280" cy="280" r="100" />
          <path d="M280 40v480M40 280h480" />
        </g>
        <g className="orbit-spin orbit-spin-a" aria-hidden="true">
          <ellipse cx="280" cy="280" rx="236" ry="96" transform="rotate(-28 280 280)" />
          <circle cx="484" cy="178" r="11" className="orbit-node" />
        </g>
        <g className="orbit-spin orbit-spin-b" aria-hidden="true">
          <ellipse cx="280" cy="280" rx="100" ry="236" transform="rotate(32 280 280)" />
          <circle cx="198" cy="487" r="8" className="orbit-node orbit-node-alt" />
        </g>
        <circle cx="280" cy="280" r="64" className="orbit-core-ring" aria-hidden="true" />
        <circle cx="280" cy="280" r="22" fill="url(#orbit-core)" aria-hidden="true" />
      </svg>
      <ul className="orbit-labels" role="list" aria-hidden="true">
        {copy.orbitLabels.map((label, index) => <li key={label} style={step(index)}>{label}</li>)}
      </ul>
    </div>
  )
}

function Counter({ value, label, index }: { value: number; label: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!motionAllowed()) {
      setShown(value)
      return
    }
    let frame = 0
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return
      observer.disconnect()
      const start = performance.now()
      const duration = 1400
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1)
        setShown(Math.round(value * (progress === 1 ? 1 : 1 - 2 ** (-10 * progress))))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.6 })
    observer.observe(node)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [value])

  return (
    <div className="ha-stat ha-reveal" ref={ref} style={step(index)}>
      <span className="ha-stat__value" aria-hidden="true">{shown}</span>
      <span className="ha-visually-hidden">{value}</span>
      <span className="ha-stat__label">{label}</span>
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage)
  const copy = translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    document.title = copy.pageTitle
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', copy.metaDescription)
  }, [copy.metaDescription, copy.pageTitle, language])

  useEffect(() => {
    const controller = initTheme({ storageKey: themeStorageKey, labels: { toLight: copy.switchTheme.light, toDark: copy.switchTheme.dark } })
    return () => controller.destroy()
  }, [copy.switchTheme.dark, copy.switchTheme.light])

  // Re-run when the language changes so the menu button picks up the translated open and close labels.
  useEffect(() => initHeader(), [language])
  useEffect(() => startReveal(), [])
  // The page renders on the client, so the browser cannot scroll to a deep link (/#work) on its own.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  const chooseLanguage = (value: Language) => {
    setLanguage(value)
    try { localStorage.setItem(languageStorageKey, value) } catch {}
  }

  return (
    <>
      <a className="ha-skip-link" href="#main">{copy.skipLink}</a>
      <div className="ha-page-lights" aria-hidden="true" />
      <header className="ha-header">
        <div className="ha-header__bar">
          <a className="ha-brand" href="#top" aria-label={copy.homeLabel}><Logo /><span className="ha-brand__name">Origin Labs</span></a>
          <nav className="ha-header__nav" aria-label={copy.primaryNavigation}>
            {navLinks.map((id) => <a href={`#${id}`} key={id}>{copy.nav[id]}</a>)}
          </nav>
          <div className="ha-header__actions">
            <div className="ha-segmented header-lang" aria-label={copy.languageLabel} role="group">
              {languages.map((value) => <button className="ha-segmented__item" aria-current={language === value ? 'true' : undefined} key={value} onClick={() => chooseLanguage(value)} title={copy.languageTitles[value]} aria-label={copy.languageTitles[value]} type="button">{value === 'pt-BR' ? 'PT' : value.toUpperCase()}</button>)}
            </div>
            <button className="ha-icon-button ha-theme-toggle" data-ha-theme-toggle type="button">
              <span className="ha-theme-toggle__sun">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></svg>
              </span>
              <span className="ha-theme-toggle__moon">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" /></svg>
              </span>
            </button>
            <button className="ha-icon-button ha-header__menu-button" type="button" data-ha-header-menu aria-controls="site-menu" aria-expanded="false" aria-label={copy.menu.open} data-label-close={copy.menu.close}>
              <span className="ha-header__menu-open">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
              </span>
              <span className="ha-header__menu-close">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" /></svg>
              </span>
            </button>
          </div>
        </div>
        <nav className="ha-header__panel" id="site-menu" aria-label={copy.menu.label} hidden>
          <ul className="ha-header__panel-links" role="list">
            {navLinks.map((id) => <li key={id}><a href={`#${id}`}>{copy.nav[id]}</a></li>)}
          </ul>
          {/* Phones: the language switch moves here so the brand name fits in the bar. */}
          <div className="ha-header__panel-actions panel-lang">
            <div className="ha-segmented" aria-label={copy.languageLabel} role="group">
              {languages.map((value) => <button className="ha-segmented__item" aria-current={language === value ? 'true' : undefined} key={value} onClick={() => chooseLanguage(value)} title={copy.languageTitles[value]} aria-label={copy.languageTitles[value]} type="button">{value === 'pt-BR' ? 'PT' : value.toUpperCase()}</button>)}
            </div>
          </div>
          <div className="ha-header__panel-actions">
            <a className="ha-button ha-button--primary" href="#contact">{copy.startConversation}</a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section className="hero ha-container" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="ha-eyebrow ha-reveal"><span className="ha-pulse-dot" aria-hidden="true" />{copy.heroKicker}</p>
            <h1 id="hero-title" className="ha-display ha-reveal" style={step(1)}>{copy.heroTitle[0]} <span className="ha-hl">{copy.heroTitle[1]}</span></h1>
            <p className="ha-lede ha-reveal" style={step(2)}>{copy.heroPositioning}</p>
            <div className="ha-button-group ha-reveal" style={step(3)}>
              <a className="ha-button ha-button--primary" href="#contact">{copy.startConversation}</a>
              <a className="ha-button ha-button--secondary" href="#approach">{copy.howWeWork}</a>
            </div>
          </div>
          <div className="hero-visual ha-reveal" style={step(2)}><Orbit copy={copy} /></div>
        </section>

        <section className="stats ha-stat-grid ha-container" aria-label={copy.statsLabel}>
          {copy.stats.map((stat, index) => <Counter index={index} key={stat.label} label={stat.label} value={stat.value} />)}
        </section>

        <section className="ha-section ha-container" id="capabilities" aria-labelledby="capabilities-title">
          <div className="ha-section-heading ha-reveal">
            <p className="ha-eyebrow">{copy.capabilitiesKicker}</p>
            <h2 id="capabilities-title" className="ha-h1">{copy.capabilitiesTitle}</h2>
            <p className="ha-lede">{copy.capabilitiesIntro}</p>
          </div>
          <ul className="capabilities ha-card-grid" role="list">
            {copy.capabilities.map((item, index) => (
              <li className="ha-reveal" style={step(index)} key={item.title}>
                <article className="ha-card ha-card--glass ha-card--wash" style={tint(['var(--ha-accent)', 'var(--ha-glow)', 'var(--ha-accent-light)', 'var(--ha-teal)'][index])}>
                  <span className="ha-icon-tile">{capabilityIcons[index]}</span>
                  <h3 className="ha-card__title">{item.title}</h3>
                  <p className="ha-card__text">{item.text}</p>
                  <div className="ha-card__footer"><span className="ha-tag">{item.tag}</span></div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className="ha-section ha-container" id="approach" aria-labelledby="approach-title">
          <div className="ha-section-heading ha-reveal">
            <p className="ha-eyebrow">{copy.approachKicker}</p>
            <h2 id="approach-title" className="ha-h1">{copy.approachTitle}</h2>
            <p className="ha-lede">{copy.approachIntro}</p>
          </div>
          <ol className="steps" role="list">
            {copy.approach.map((item, index) => (
              <li className="ha-card ha-card--glass ha-reveal" style={step(index)} key={item.title}>
                <span className="ha-numeral step-number" aria-hidden="true">0{index + 1}</span>
                <h3 className="ha-card__title">{item.title}</h3>
                <p className="ha-card__text">{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="ha-section ha-container" id="work" aria-labelledby="work-title">
          <div className="ha-section-heading ha-reveal">
            <p className="ha-eyebrow">{copy.workKicker}</p>
            <h2 id="work-title" className="ha-h1">{copy.workTitle}</h2>
          </div>
          <div className="showcases">
            {copy.projects.map((project, index) => {
              const link = projectLinks[index]
              return (
                <article className="showcase ha-card ha-card--glass ha-card--wash ha-reveal" style={tint(link.color)} key={project.name}>
                  <div className="showcase-copy">
                    <p className="ha-eyebrow"><span className="ha-pulse-dot" aria-hidden="true" />{project.status}</p>
                    <h3>{project.name}</h3>
                    <p className="showcase-tagline">{project.tagline}</p>
                    <p>{project.description}</p>
                    <ul className="ticks" role="list">
                      {project.highlights.map((text) => <li key={text}>{text}</li>)}
                    </ul>
                    <div className="ha-button-group">
                      <a className="ha-button ha-button--primary" href={link.url} rel="noopener">{project.visit}<span className="ha-visually-hidden"> ({link.host})</span></a>
                      {'sourceUrl' in link && project.source ? <a className="ha-button ha-button--secondary" href={link.sourceUrl} rel="noopener">{project.source}<span className="ha-visually-hidden"> (github.com/originlabsbr/halora)</span></a> : null}
                    </div>
                  </div>
                  <div className="report" role="group" aria-label={project.panelTitle}>
                    <p className="report-title">{project.panelTitle}</p>
                    <ul role="list">
                      {project.checks.map((text, row) => (
                        <li className="report-row" style={step(row)} key={text}>
                          <span className="report-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
                          {text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="ha-section ha-container" id="contact" aria-labelledby="contact-title">
          <div className="contact ha-card ha-card--glass ha-card--wash ha-reveal" style={tint('var(--ha-accent)')}>
            <p className="ha-eyebrow">{copy.contactKicker}</p>
            <h2 id="contact-title" className="ha-h1">{copy.contactTitle}</h2>
            <p className="ha-lede">{copy.contactDescription}</p>
            <a className="ha-button ha-button--primary" href={githubUrl}>{copy.visitGithub}</a>
          </div>
        </section>
      </main>

      <footer className="ha-footer">
        <div className="ha-container">
          <div className="ha-footer__grid">
            <div className="footer-brand"><strong>Origin Labs</strong><span>{copy.footerNote}</span><span>CNPJ 68.033.263/0001-30</span></div>
            <nav aria-label={copy.footerNavigation}>
              <ul className="ha-footer__links" role="list">
                <li><a href="#capabilities">{copy.nav.capabilities}</a></li>
                <li><a href="#approach">{copy.nav.approach}</a></li>
                <li><a href="#work">{copy.nav.work}</a></li>
                <li><a href="#contact">{copy.nav.contact}</a></li>
                <li><a href={githubUrl}>GitHub</a></li>
              </ul>
            </nav>
            <ul className="ha-footer__links footer-legal" role="list">
              <li><span>{copy.privacy}</span></li>
              <li><span>{copy.terms}</span></li>
            </ul>
          </div>
          <p className="ha-footer__bottom"><a className="ha-link ha-link--subtle" href={haloraUrl} rel="noopener">{copy.builtWith}</a></p>
        </div>
      </footer>
    </>
  )
}

export default App
