# Vishrut Vats, portfolio

Source for https://vishrutvats-dev.github.io, built with Next.js, React and TypeScript, and exported as a static site.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # writes the static site to ./out
```

- `data/portfolio.ts`: roles, projects, certifications and chart data
- `components/`: one component per section or chart
- `app/`: page, layout and styles

## Tests

```bash
npx playwright install chromium   # once
npm test                          # Jest and React Testing Library
npm run test:coverage
npm run build && npm run test:e2e # Playwright, against the exported site
npm run test:update               # accept intended changes to snapshots
```

Picture snapshots depend on the operating system's fonts. The saved ones were taken on Windows; on another system, run `npx playwright test --update-snapshots` first. GitHub skips them and runs everything else.

Pushing to `main` tests, builds and deploys the site through GitHub Actions.
