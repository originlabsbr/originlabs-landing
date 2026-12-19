# System Overview

Origin Labs landing is one static trilingual page. React owns content and behavior, [Halora](https://designsystem.lab.mateuseap.com) (`@originlabsbr/halora`, bundled from its release tarball) owns tokens, themes, components, and the theme, header, and reveal behaviors, local CSS owns the page-specific visuals, and Vite emits deployable files to `dist/`.

```mermaid
flowchart TB
    Browser["browser"]
    Nginx["nginx pod<br/>unprivileged, static assets"]
    React["React + Vite<br/>EN, PT-BR, ES content"]

    Browser -->|HTTPS| Nginx
    Nginx --> React
```

## Page Structure

The visual language follows the Honda Turbo pattern: dark canvas, warm orange accent, fixed ambient lights (Halora `.ha-page-lights`), glass cards with a color wash from the top-right corner, and large display type.

| Section | Purpose |
|---------|---------|
| Header | Transparent bar that becomes a floating glass pill after scrolling. Holds navigation, language selector, and theme toggle. |
| Hero | Headline, positioning, primary CTA, "How we work" CTA, and an animated orbital SVG. |
| At a glance | Animated counters. Only verifiable facts: four capability areas, three working steps, three live products (Capô Aberto, Halora and Bem-casado). |
| Capabilities | Four cards with icon tiles. |
| Approach | Three numbered steps. |
| Work | Three showcases, all Live: Capô Aberto (link to the product), Halora, the open design system (links to its documentation site and GitHub repository), and Bem-casado, the private photo and video wall per wedding (link to its sales landing only, because its repository is private). Each has a highlights list and a panel. |
| Contact | Call to action pointing to the GitHub organization. |
| Footer | Company identifier, navigation, legal placeholders, and a "Built with Halora" link to the design system site. |

## Source Layout

| File | Role |
|------|------|
| `src/copy.ts` | Types and the English, Brazilian Portuguese, and Spanish translation table |
| `src/App.tsx` | Components, language state, counters, and the calls that start Halora's theme, header, and reveal behaviors |
| `src/main.tsx` | Imports fonts, the Halora CSS files this page uses, then `src/styles.css` |
| `src/styles.css` | Page-specific styles only: hero, orbit, stat layout on phones, steps, showcase and report panel, contact, footer extras |
| `public/theme-init.js` | Pre-paint theme script, the output of Halora's `themeInitScript({ storageKey: 'originlabs-theme' })` (external because the CSP forbids inline scripts; a test keeps it in sync) |
| `public/` | `robots.txt`, `sitemap.xml`, `favicon.svg`, `og.png` |

## Motion

Elements with the `ha-reveal` class fade in once through Halora's `startReveal()`: a single `IntersectionObserver` with threshold 0 and no negative margin, plus a `MutationObserver` so nodes remounted by a language switch are revealed too. The hidden state only applies under `html.ha-reveal-on`, which Halora sets only when JavaScript runs and motion is allowed, so content stays visible otherwise. The report rows in the showcase use the same root flag. Counters check Halora's `motionAllowed()` and animate with `requestAnimationFrame`. There are no animation libraries. Under `prefers-reduced-motion: reduce` all animation and transitions are disabled and counters show final values.

## Internationalization

Every user-facing string ships in English, Brazilian Portuguese, and Spanish from one translation table in `src/copy.ts`. The selector persists to `localStorage` and updates `document.documentElement.lang`, the document title, and the meta description.

## Themes

Light and dark palettes are Halora `--ha-*` custom properties under `data-theme` on `<html>`. Resolution order: stored choice in `localStorage` (`originlabs-theme`), then `prefers-color-scheme`, then light. `public/theme-init.js` sets the attribute before first paint, and Halora's `initTheme()` wires the toggle, persistence, cross-tab sync, and the translated `aria-label`. Without a stored choice the page tracks system changes until the user picks a theme.

## Fonts

Self-hosted through Fontsource, latin subset only: Inter 400/500/600 (UI and body), JetBrains Mono 500 (labels), Saira Condensed 600 (large numbers).

## SEO

`index.html` carries canonical, Open Graph, Twitter, and JSON-LD tags for `https://originlabs.lab.mateuseap.com/`. Update them together with `public/sitemap.xml` and `public/robots.txt` when the public domain changes.
