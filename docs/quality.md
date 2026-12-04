# Quality measurements

Results of the Phase 7 checks, measured on the production build (`npm run build`, served with
`vite preview`) on a development machine. Numbers are from real runs, not estimates.

## Lighthouse (Chrome, local preview, 2026-12-04)

| Form factor | Performance | Accessibility | Best Practices | SEO |
| ----------- | ----------- | ------------- | -------------- | --- |
| Mobile      | 99          | 100           | 100            | 100 |
| Desktop     | 100         | 100           | 100            | 100 |

Mobile: FCP 1.6 s, LCP 2.0 s, TBT 40 ms, CLS 0.

Limitations: measured on localhost, not on the public GitHub Pages URL (re-measure after deployment);
the Home page only; Lighthouse's experimental "Agentic Browsing" category (llms.txt, ard-schema)
is not relevant to this site and is not addressed.

## Colour contrast (WCAG 2.x, computed from the design tokens)

Every text/background pair used by the design tokens reaches at least 4.5:1 in both themes
(lowest: 5.24:1 accent on soft background, dark theme; 5.62:1 in the light theme). Two light-theme
badge colours were darkened after measuring 4.49:1.

## Automated accessibility tests

`tests/quality.test.tsx` runs axe-core on every route, the 404 page and the open skill dialog
(no violations). jsdom cannot compute colours, so contrast is covered by the measurement above.
This does not replace manual testing with a screen reader.

## Responsive layout

Checked at 390 px, 768 px and 1280 px in light and dark themes on all eight routes: no horizontal
overflow. Mobile screenshots of Home, Projects and the open mobile menu were inspected visually.
