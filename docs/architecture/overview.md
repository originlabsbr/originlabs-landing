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
| Work | Five showcases, each in the world of its product (see [Showcases](#showcases)): Capô Aberto, Halden (being built, link to the page with its waiting list), Bem-casado, Licitação na Mão (in closed test, with a search open to everyone) and Halora, the open design system (documentation site and GitHub repository). The repositories of Halden, Bem-casado and Licitação na Mão are private, so only their pages are linked. |
| Contact | Call to action pointing to the GitHub organization. |
| Footer | Company identifier, navigation, legal placeholders, and a "Built with Halora" link to the design system site. |

## Source Layout

| File | Role |
|------|------|
| `src/copy.ts` | Types and the English, Brazilian Portuguese, and Spanish translation table |
| `src/App.tsx` | Components, language state, counters, and the calls that start Halora's theme, header, and reveal behaviors |
| `src/main.tsx` | Imports fonts, the Halora CSS files this page uses, then `src/styles.css` and `src/worlds.css` |
| `src/styles.css` | Page-specific styles only: hero, orbit, stat layout on phones, steps, contact, footer extras |
| `src/worlds.tsx`, `src/worlds.css` | The marks, the scenes and the worlds of the showcases |
| `public/theme-init.js` | Pre-paint script: the output of Halora's `themeInitScript({ storageKey: 'originlabs-theme' })`, then the stored language and the reveal class (external because the CSP forbids inline scripts; a test keeps it in sync) |
| `prerender.ts`, `src/written.tsx` | After the build, write one HTML page for each language (`/`, `/pt/`, `/es/`), which React hydrates |
| `public/` | `robots.txt`, `sitemap.xml`, `llms.txt`, `favicon.svg`, `og.png` |

## Showcases

One card for every product made them all look the same, so each one has the face of the product itself:

| Product | World | Scene |
|---------|-------|-------|
| Capô Aberto | Its blue, light or dark with the page, Archivo | A plate is typed and the sample report comes out. Same made-up data as the example in its own page |
| Halden | Always dark, Geist | Agents work in a tree, one asks, the answer comes from the phone and the work ends |
| Bem-casado | Always cream and terracotta, Cormorant Garamond | The card of the table, with a QR code that opens its page, and the photos that arrive on the wall. The couple is made up |
| Licitação na Mão | Neutral, with its blue, light or dark with the page, Geist | A word is typed, the map of Brazil lights where it is wanted (places of a real day, `src/brazil.ts`), and three lines leave to the value, the city and the deadline of a notice. The three notices are made up |
| Halora | The page itself | A board with real components. The buttons change `data-brand` and `data-theme`, which is all that a brand of Halora needs |

A world only sets custom properties over the tokens of Halora, so the buttons and the text follow it. A scene has three stages in `data-stage`: `still` (finished, the default), `wait` (hides what will come) and `play` (brings it once, when a third of the scene is on the screen). Without motion a scene is born `still`. Nothing repeats. Four scenes are pictures with a description in every language; the board of Halora is a group with buttons. Capô Aberto, Bem-casado and Licitação na Mão speak Portuguese in their scenes, as the products do.

To add a product: an `id` in `ProjectId`, its words in the three languages, its link in `projectLinks`, and a mark, a scene and a world.

## Motion

Elements with the `ha-reveal` class fade in once through Halora's `startReveal()`: a single `IntersectionObserver` with threshold 0 and no negative margin, plus a `MutationObserver` so nodes remounted by a language switch are revealed too. The hidden state only applies under `html.ha-reveal-on`, which Halora sets only when JavaScript runs and motion is allowed, so content stays visible otherwise. The scenes of the showcases have a stage of their own (see [Showcases](#showcases)). Counters check Halora's `motionAllowed()` and animate with `requestAnimationFrame`. There are no animation libraries. Under `prefers-reduced-motion: reduce` all animation and transitions are disabled and counters show final values.

## Internationalization

Every user-facing string ships in English, Brazilian Portuguese, and Spanish from one translation table in `src/copy.ts`. Each language has its own address (`/` English, `/pt/`, `/es/`) and the address decides the language. The selector switches in place, moves the address, persists to `localStorage` and updates `document.documentElement.lang`, the document title, and the meta description. Who has a stored choice and opens `/` is taken to it by `public/theme-init.js`, before the first paint.

## Themes

Light and dark palettes are Halora `--ha-*` custom properties under `data-theme` on `<html>`. Resolution order: stored choice in `localStorage` (`originlabs-theme`), then `prefers-color-scheme`, then light. `public/theme-init.js` (which also turns on `ha-reveal-on`, so the written page does not show and then hide) sets the attribute before first paint, and Halora's `initTheme()` wires the toggle, persistence, cross-tab sync, and the translated `aria-label`. Without a stored choice the page tracks system changes until the user picks a theme.

## Fonts

Self-hosted through Fontsource, latin subset only: Inter 400/500/600 (UI and body), JetBrains Mono 500 (labels), Saira Condensed 600 (large numbers). The showcases use the letters of their products: Archivo 700 (Capô Aberto), Cormorant Garamond 500 and italic (Bem-casado) and Geist 600 (Halden).

## SEO

`index.html` carries canonical, Open Graph, Twitter, and JSON-LD tags for `https://originlabs.lab.mateuseap.com/`; `prerender.ts` rewrites them for each language and adds the `hreflang` links. nginx answers 404 to unknown addresses. Update `index.html`, `prerender.ts`, `public/sitemap.xml`, `public/robots.txt` and `public/llms.txt` when the public domain changes.
