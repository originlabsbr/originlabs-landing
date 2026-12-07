import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import '@fontsource/saira-condensed/latin-600.css'
import '@originlabsbr/halora/tokens.css'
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
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
