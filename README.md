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

Pushing to `main` builds and deploys the site through GitHub Actions.
