# Lex Analyse — Аналіз Законодавства України

React + TypeScript app for browsing and analysing Ukrainian legislation.

## Quick Start

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Project Structure

```
src/
├── types/
│   └── law.ts          # TypeScript interfaces (Law, Article, etc.)
├── services/
│   └── radaApi.ts      # API client for zakon.rada.gov.ua + mock data
├── store/
│   └── lawStore.ts     # Zustand global state
├── utils/
│   └── labels.ts       # Ukrainian labels, colors for categories/statuses
├── components/
│   ├── layout/
│   │   └── Layout.tsx  # Sidebar + main shell
│   ├── laws/
│   │   └── LawCard.tsx # Law card component
│   └── ui/
│       └── SearchBar.tsx
└── pages/
    ├── LibraryPage.tsx  # Main law browser
    └── AnalyticsPage.tsx
```

## Data Sources

- **Verkhovna Rada Open Data**: https://data.rada.gov.ua/open/main/api
- **Zakon.rada.gov.ua**: https://zakon.rada.gov.ua

### Connect Real API

Edit `src/services/radaApi.ts` — replace the mock return with:

```ts
const res = await fetch('https://data.rada.gov.ua/ogd/zak/skl9/Bills9Gol.json')
const raw = await res.json()
```

The Vite dev server is pre-configured to proxy `/api/rada` → `https://data.rada.gov.ua`.

## Tech Stack

- React 18 + TypeScript
- Vite (dev server + bundler)
- Tailwind CSS (styling)
- Zustand (state management)
- React Router v6 (routing)
- Lucide React (icons)

## Next Steps

- [ ] Wire up real Rada API (replace mock data)
- [ ] Law detail page with article-by-article view
- [ ] Cross-reference graph
- [ ] AI summarization via Claude API
- [ ] Export to PDF / CSV
