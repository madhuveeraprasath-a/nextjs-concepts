# Next.js Concepts — App Router vs Page Router

One repo, two Next.js projects showing both routing paradigms side by side.

```
nextjs-concepts/
├── app-router/     ← Next.js 13+ App Router (app/ directory)
└── page-router/    ← Next.js 12 Page Router (pages/ directory)
```

---

## 🟢 App Router (`/app-router`)

| # | Concept | Key idea |
|---|---------|---------|
| 01 | File-based Routing | `page.tsx` inside folders = route |
| 02 | Nested Layouts | `layout.tsx` persists across child routes |
| 03 | Server vs Client Components | Server by default, `"use client"` for interactivity |
| 04 | Server Actions | `"use server"` — forms without API routes |
| 05 | Loading & Error UI | `loading.tsx` + `error.tsx` = automatic Suspense |
| 06 | Route Groups | `(group)` folders — organize without affecting URL |
| 07 | Dynamic Routes | `[id]` folders + `generateStaticParams` |
| 08 | Metadata API | `export metadata` or `generateMetadata` for SEO |
| 09 | Streaming with Suspense | Progressive rendering from server |
| 10 | Parallel Routes | `@slot` convention — multiple pages in one layout |

```bash
cd app-router && npm install && npm run dev
```

---

## 🟠 Page Router (`/page-router`)

| # | Concept | Key idea |
|---|---------|---------|
| 01 | File-based Routing | Every file in `pages/` = route |
| 02 | _app & _document | Global wrapper + HTML shell |
| 03 | getStaticProps | Build-time data fetching (SSG) |
| 04 | getServerSideProps | Per-request data fetching (SSR) |
| 05 | API Routes | `pages/api/` = serverless endpoints |
| 06 | Dynamic Routes | `[id].tsx` + `getStaticPaths` + fallback |
| 07 | useRouter | Navigation, query params, router events |
| 08 | next/link & next/image | Prefetch + image optimization |
| 09 | Custom 404 & 500 | `404.tsx`, `500.tsx`, `_error.tsx` |
| 10 | ISR | `revalidate` — static pages that update |

```bash
cd page-router && npm install && npm run dev
```

---

## Key Differences

| Feature | App Router | Page Router |
|---------|-----------|------------|
| Default component type | Server Component | Client Component |
| Data fetching | async/await in component | getStaticProps / getServerSideProps |
| Layouts | `layout.tsx` (nested) | `_app.tsx` (single) |
| API routes | `app/api/route.ts` | `pages/api/*.ts` |
| Loading UI | `loading.tsx` | Manual with state |
| Error UI | `error.tsx` | `_error.tsx` |
| Metadata | `export metadata` | `<Head>` from next/head |
| Streaming | Built-in Suspense | Not supported |

---

Built with Next.js · TypeScript · Tailwind CSS
