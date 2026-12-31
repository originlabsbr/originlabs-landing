# Testing

```bash
npm test
npm run typecheck
npm run build
docker build -t originlabs-landing:test .
```

`tests/landing.test.js` covers content, locale completeness, theme resolution (key, pre-paint script, meta tags), SEO tags and crawl files, the written page of each language, the stored-language redirect, and accessibility contracts. New behavior needs new tests; do not weaken a test to make a change pass.
