import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { languages, themes, translations } from './copy'
import type { Copy, Language, Theme } from './copy'

const githubUrl = 'https://github.com/originlabsbr'
const workUrl = 'https://capoaberto.com.br'
const languageStorageKey = 'originlabs-language'
const themeStorageKey = 'originlabs-theme'

function readStoredLanguage(): Language {
  try {
    const stored = localStorage.getItem(languageStorageKey)
    if (languages.includes(stored as Language)) return stored as Language
  } catch {}
  return 'en'
}

function readInitialTheme(): Theme {
  const applied = document.documentElement.dataset.theme
  if (themes.includes(applied as Theme)) return applied as Theme
  try {
    const stored = localStorage.getItem(themeStorageKey)
    if (themes.includes(stored as Theme)) return stored as Theme
  } catch {}
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

const step = (index: number): CSSProperties => ({ '--i': index }) as CSSProperties
const tint = (color: string): CSSProperties => ({ '--cor': color }) as CSSProperties

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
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
    <svg className="logo-mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
      <circle cx="16" cy="16" r="13" fill="none" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.5" />
      <ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(-30 16 16)" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="4.2" fill="var(--accent)" />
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
            <stop offset="0" stopColor="var(--accent-light)" />
            <stop offset="1" stopColor="var(--accent)" />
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
      <ul className="orbit-labels" aria-hidden="true">
        {copy.orbitLabels.map((label, index) => <li key={label} style={step(index)}>{label}</li>)}
      </ul>
    </div>
  )
}

function Counter({ value, label }: { value: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
    <div className="stat" ref={ref}>
      <span className="stat-value" aria-hidden="true">{shown}</span>
      <span className="visually-hidden">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage)
  const [theme, setTheme] = useState<Theme>(readInitialTheme)
  const [scrolled, setScrolled] = useState(false)
  const copy = translations[language]
  const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'

  useEffect(() => {
    document.documentElement.lang = language
    document.title = copy.pageTitle
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute('content', copy.metaDescription)
  }, [copy.metaDescription, copy.pageTitle, language])

  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])

  useEffect(() => {
    const media = matchMedia('(prefers-color-scheme: dark)')
    const followSystemTheme = (event: MediaQueryListEvent) => {
      try { if (themes.includes(localStorage.getItem(themeStorageKey) as Theme)) return } catch {}
      setTheme(event.matches ? 'dark' : 'light')
    }
    media.addEventListener('change', followSystemTheme)
    return () => media.removeEventListener('change', followSystemTheme)
  }, [])

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const chooseLanguage = (value: Language) => {
    setLanguage(value)
    try { localStorage.setItem(languageStorageKey, value) } catch {}
  }
  const toggleTheme = () => {
    setTheme(nextTheme)
    try { localStorage.setItem(themeStorageKey, nextTheme) } catch {}
  }

  return (
    <>
      <a className="skip-link" href="#main">{copy.skipLink}</a>
      <div className="lights" aria-hidden="true" />
      <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
        <div className="bar">
          <a className="wordmark" href="#top" aria-label={copy.homeLabel}><Logo /><span>Origin Labs</span></a>
          <nav className="main-nav" aria-label={copy.primaryNavigation}>
            <a href="#capabilities">{copy.nav.capabilities}</a>
            <a href="#approach">{copy.nav.approach}</a>
            <a href="#work">{copy.nav.work}</a>
            <a href="#contact">{copy.nav.contact}</a>
          </nav>
          <div className="preferences">
            <div className="language-selector" aria-label={copy.languageLabel} role="group">
              {languages.map((value) => <button aria-current={language === value ? 'true' : undefined} key={value} onClick={() => chooseLanguage(value)} title={copy.languageTitles[value]} aria-label={copy.languageTitles[value]} type="button">{value === 'pt-BR' ? 'PT' : value.toUpperCase()}</button>)}
            </div>
            <button aria-label={copy.switchTheme[nextTheme]} className="theme-toggle" onClick={toggleTheme} title={copy.switchTheme[nextTheme]} type="button">
              <svg className="theme-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                {theme === 'dark'
                  ? <><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" /></>
                  : <path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z" />}
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="top" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow reveal" data-reveal><span className="pulse-dot" aria-hidden="true" />{copy.heroKicker}</p>
            <h1 id="hero-title" className="reveal" data-reveal style={step(1)}>{copy.heroTitle[0]} <span className="hl">{copy.heroTitle[1]}</span></h1>
            <p className="lede reveal" data-reveal style={step(2)}>{copy.heroPositioning}</p>
            <div className="actions reveal" data-reveal style={step(3)}>
              <a className="button button-primary" href="#contact">{copy.startConversation}</a>
              <a className="button button-secondary" href="#approach">{copy.howWeWork}</a>
            </div>
          </div>
          <div className="hero-visual reveal" data-reveal style={step(2)}><Orbit copy={copy} /></div>
        </section>

        <section className="stats wrap" aria-label={copy.statsLabel}>
          {copy.stats.map((stat, index) => <div className="stat-cell reveal" data-reveal style={step(index)} key={stat.label}><Counter value={stat.value} label={stat.label} /></div>)}
        </section>

        <section className="section wrap" id="capabilities" aria-labelledby="capabilities-title">
          <div className="section-heading reveal" data-reveal>
            <p className="kicker">{copy.capabilitiesKicker}</p>
            <h2 id="capabilities-title">{copy.capabilitiesTitle}</h2>
            <p className="section-intro">{copy.capabilitiesIntro}</p>
          </div>
          <ul className="grid">
            {copy.capabilities.map((item, index) => (
              <li className="card reveal" data-reveal style={{ ...step(index), ...tint(['var(--accent)', 'var(--glow)', 'var(--accent-light)', 'var(--teal)'][index]) }} key={item.title}>
                <span className="tile">{capabilityIcons[index]}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="tag">{item.tag}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="section wrap" id="approach" aria-labelledby="approach-title">
          <div className="section-heading reveal" data-reveal>
            <p className="kicker">{copy.approachKicker}</p>
            <h2 id="approach-title">{copy.approachTitle}</h2>
            <p className="section-intro">{copy.approachIntro}</p>
          </div>
          <ol className="steps">
            {copy.approach.map((item, index) => (
              <li className="step reveal" data-reveal style={step(index)} key={item.title}>
                <span className="step-number" aria-hidden="true">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section wrap" id="work" aria-labelledby="work-title">
          <div className="section-heading reveal" data-reveal>
            <p className="kicker">{copy.workKicker}</p>
            <h2 id="work-title">{copy.workTitle}</h2>
          </div>
          <article className="showcase card reveal" data-reveal style={tint('var(--accent)')}>
            <div className="showcase-copy">
              <p className="status"><span className="pulse-dot" aria-hidden="true" />{copy.workStatus}</p>
              <h3>{copy.workName}</h3>
              <p className="showcase-tagline">{copy.workTagline}</p>
              <p>{copy.workDescription}</p>
              <ul className="ticks">
                {copy.workHighlights.map((text) => <li key={text}>{text}</li>)}
              </ul>
              <a className="button button-primary" href={workUrl} rel="noopener">{copy.workVisit}<span className="visually-hidden"> (capoaberto.com.br)</span></a>
            </div>
            <div className="report" role="group" aria-label={copy.workPanelTitle}>
              <p className="report-title">{copy.workPanelTitle}</p>
              <ul>
                {copy.workChecks.map((text, index) => (
                  <li className="report-row" style={step(index)} key={text}>
                    <span className="report-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
                    {text}
                  </li>
                ))}
              </ul>
            </div>
          </article>
          <p className="empty-state">{copy.workEmpty}</p>
        </section>

        <section className="section wrap" id="contact" aria-labelledby="contact-title">
          <div className="contact card reveal" data-reveal style={tint('var(--accent)')}>
            <p className="kicker">{copy.contactKicker}</p>
            <h2 id="contact-title">{copy.contactTitle}</h2>
            <p className="section-intro">{copy.contactDescription}</p>
            <a className="button button-primary" href={githubUrl}>{copy.visitGithub}</a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="wrap footer-inner">
          <div className="footer-brand"><strong>Origin Labs</strong><span>{copy.footerNote}</span><span>CNPJ 68.033.263/0001-30</span></div>
          <nav aria-label={copy.footerNavigation}>
            <a href="#capabilities">{copy.nav.capabilities}</a>
            <a href="#approach">{copy.nav.approach}</a>
            <a href="#work">{copy.nav.work}</a>
            <a href="#contact">{copy.nav.contact}</a>
            <a href={githubUrl}>GitHub</a>
          </nav>
          <p className="legal"><span>{copy.privacy}</span><span>{copy.terms}</span></p>
        </div>
      </footer>
    </>
  )
}

export default App
