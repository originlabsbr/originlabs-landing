import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import '@fontsource/saira-condensed/latin-600.css'
// The letters of the products, for their showcases only.
import '@fontsource/archivo/latin-700.css'
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/latin-500-italic.css'
import '@fontsource/geist-sans/latin-600.css'
import '@originlabsbr/halora/tokens.css'
import '@originlabsbr/halora/brands/halora.css'
import '@originlabsbr/halora/brands/ocean.css'
import '@originlabsbr/halora/brands/forest.css'
import '@originlabsbr/halora/brands/mono.css'
import '@originlabsbr/halora/base.css'
import '@originlabsbr/halora/components/typography.css'
import '@originlabsbr/halora/components/button.css'
import '@originlabsbr/halora/components/card.css'
import '@originlabsbr/halora/components/chip.css'
import '@originlabsbr/halora/components/header.css'
import '@originlabsbr/halora/components/lights.css'
import '@originlabsbr/halora/components/reveal.css'
import '@originlabsbr/halora/components/toggles.css'
import '@originlabsbr/halora/components/blocks.css'
import './styles.css'
import './worlds.css'
import App from './App'
import { languageAt } from './copy'

// The pages come written from the build (prerender.ts), and React takes them as they are. The dev server sends them empty.
const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App language={languageAt(location.pathname)} />
  </StrictMode>
)
// The CSP allows style set by script, and not style written in the HTML (see prerender.ts).
for (const element of root.querySelectorAll<HTMLElement>('[data-style]')) {
  element.style.cssText = element.dataset.style!
  element.removeAttribute('data-style')
}
if (root.firstChild) hydrateRoot(root, app)
else createRoot(root).render(app)
