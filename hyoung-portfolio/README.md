# HYOUNG — Portfolio

Editorial, interactive portfolio for Hyoun-Young Cho. Frontend only: no database, API, authentication or backend.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Deploy on Vercel as a Vite project (build: `npm run build`, output: `dist`).

## Customize

- Projects, links, roles, dates: `src/main.tsx` > `projects` array
- Colors, type, layout, responsiveness: `src/style.css`
- Site title and search description: `index.html`
- Placeholder artwork is CSS-generated; replace `ProjectVisual` with project screenshots or animations before publishing.

Content is intentionally visual and concise; each project card links to its existing full case study in Notion.
