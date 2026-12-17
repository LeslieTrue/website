# Tianzhe Chu Website

Personal academic website built with Vite and TypeScript, deployed to GitHub Pages.

## Development

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

Static subpages and public assets live under `public/` so their deployed URLs stay stable.

### Blog counters

Posts show anonymous views and likes through the shared `public/blogs/engagement.js`.
A post opts in with a `data-article-stats` block whose `data-article` names its counter
route (`/api/counts/<article>`). The scaling article predates this: it has no
`data-article`, keeps the bare `/api/counts` route and the `scaling-engagement-v1:`
storage keys, and its English and Chinese pages share one count. Any other article keeps
its row hidden until its route answers with its own name, so a page can ship before its
backend route is deployed. Views are deduplicated for 30 minutes per browser; likes use a
persistent random browser ID. No sign-in is required. Clearing browser storage or changing
devices can count again; these are anonymous engagement counts, not verified unique people.

The persistent D1 backend is managed through Sites:
- Project: `appgprj_6aed6c2be8f08191a83b9c5db3761cf4`
- Endpoint: https://tianzhe-scaling-counter.ami-labs-7159.chatgpt.site/api/counts
- Local backend checkout: `../scaling-blog-counter`
- The backend's `.openai/hosting.json` retains its identity; reuse it for updates.

Backend tests must use the local D1 preview, not the production counter. For frontend
QA, replace the endpoint only in the built `dist/blogs/engagement.js` with
`http://127.0.0.1:8787/api/counts`, then rebuild before deployment. Backend migration
and publishing follow the Sites skill; GitHub Pages continues to host the blog.
