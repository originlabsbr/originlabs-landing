import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import type { Language } from './copy'

/** The page of one language as it is before it runs, for who reads it without running it. Only prerender.ts uses this. */
export const written = (language: Language) => renderToString(<StrictMode><App language={language} /></StrictMode>)
export { languages, paths, translations } from './copy'
