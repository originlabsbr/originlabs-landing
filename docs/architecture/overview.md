# System Overview

Origin Labs landing is one static trilingual page. React owns content and behavior, CSS owns the responsive layout, ambient lighting, motion, and light/dark themes, and Vite emits deployable files to `dist/`.

```mermaid
flowchart TB
    Browser["browser"]
    Nginx["nginx pod<br/>unprivileged, static assets"]
    React["React + Vite<br/>EN, PT-BR, ES content"]

    Browser -->|HTTPS| Nginx
    Nginx --> React
```

## Page Structure

The visual language follows the Honda Turbo pattern: dark canvas, warm orange accent, fixed ambient lights (orange, violet, teal), glass cards with a color wash from the top-right corner, and large display type.

| Section | Purpose |
|---------|---------|
| Header | Transparent bar that becomes a floating glass pill after scrolling. Holds navigation, language selector, and theme toggle. |
| Hero | Headline, positioning, primary CTA, "How we work" CTA, and an animated orbital SVG. |
| At a glance | Animated counters. Only verifiable facts: four capability areas, three working steps, one live product. |
| Capabilities | Four cards with icon tiles. |
| Approach | Three numbered steps. |
| Work | Capô Aberto showcase with a link to the live product. |
| Contact | Call to action pointing to the GitHub organization. |
| Footer | Company identifier, navigation, and legal placeholders. |

## Source Layout

| File | Role |
|------|------|
| `src/copy.ts` | Types and the English, Brazilian Portuguese, and Spanish translation table |
| `src/App.tsx` | Components, theme and language state, scroll header, counters |
| `src/reveal.ts` | Scroll reveal: one IntersectionObserver plus a MutationObserver for remounted nodes |
| `src/styles.css` | Design tokens for both themes, layout, motion, reduced-motion rules |
| `public/theme-init.js` | Pre-paint theme script (external because the CSP forbids inline scripts) |
| `public/` | `robots.txt`, `sitemap.xml`, `favicon.svg`, `og.png` |

## Motion

Elements marked `data-reveal` fade in once through `src/reveal.ts`: a single `IntersectionObserver` with threshold 0 and no negative margin, plus a `MutationObserver` so nodes remounted by a language switch are revealed too. The hidden state only applies under `html.reveal-on`, which the script sets, so content stays visible if the script does not run. Counters use the same API with `requestAnimationFrame`. There are no animation libraries. Under `prefers-reduced-motion: reduce` all animation and transitions are disabled and counters show final values.

## Internationalization

Every user-facing string ships in English, Brazilian Portuguese, and Spanish from one translation table in `src/copy.ts`. The selector persists to `localStorage` and updates `document.documentElement.lang`, the document title, and the meta description.

## Themes

Light and dark palettes are CSS custom properties under `data-theme` on `<html>`. Resolution order: stored choice in `localStorage` (`originlabs-theme`), then `prefers-color-scheme`, then light. `public/theme-init.js` sets the attribute before first paint. Without a stored choice the page tracks system changes until the user picks a theme.

## Fonts

Self-hosted through Fontsource, latin subset only: Inter 400/500/600 (UI and body), JetBrains Mono 500 (labels), Saira Condensed 600 (large numbers).

## SEO

`index.html` carries canonical, Open Graph, Twitter, and JSON-LD tags for `https://originlabs.lab.mateuseap.com/`. Update them together with `public/sitemap.xml` and `public/robots.txt` when the public domain changes.
