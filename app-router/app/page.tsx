import Link from "next/link";

const concepts = [
  { id: "01-file-routing", title: "File-based Routing", emoji: "📁", desc: "page.tsx, folder = route, automatic routing" },
  { id: "02-nested-layouts", title: "Nested Layouts", emoji: "🗂️", desc: "layout.tsx wraps child routes, persistent UI" },
  { id: "03-server-client", title: "Server vs Client Components", emoji: "⚡", desc: "'use client' directive, when to use each" },
  { id: "04-server-actions", title: "Server Actions", emoji: "🔁", desc: "Form submissions without API routes" },
  { id: "05-loading-error", title: "Loading & Error UI", emoji: "🔄", desc: "loading.tsx, error.tsx, automatic Suspense" },
  { id: "06-route-groups", title: "Route Groups", emoji: "📦", desc: "(group) folders — organize without affecting URL" },
  { id: "07-dynamic-routes", title: "Dynamic Routes", emoji: "🔀", desc: "[id], [...slug], generateStaticParams" },
  { id: "08-metadata", title: "Metadata API", emoji: "🏷️", desc: "export metadata, generateMetadata, SEO" },
  { id: "09-streaming", title: "Streaming with Suspense", emoji: "🌊", desc: "Stream UI progressively from server" },
  { id: "10-parallel-routes", title: "Parallel Routes", emoji: "🔱", desc: "@slot convention, simultaneous rendering" },
];

export default function Home() {
  return (
    <div>
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-900/40 border border-green-700 rounded-full text-green-400 text-xs font-semibold mb-4">
          🟢 App Router · app/ directory · Next.js 13+
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">App Router Concepts</h1>
        <p className="text-slate-400">The modern Next.js router. Server Components by default, layouts, streaming and more.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {concepts.map((c, i) => (
          <Link key={c.id} href={`/${c.id}`}
            className="group p-5 rounded-xl border border-slate-700 bg-slate-800 hover:border-green-500 transition-all">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{c.emoji}</span>
              <div>
                <div className="text-slate-500 text-xs font-mono mb-0.5">#{String(i + 1).padStart(2, "0")}</div>
                <div className="font-bold text-white group-hover:text-green-400 transition-colors">{c.title}</div>
                <div className="text-slate-400 text-sm mt-0.5">{c.desc}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 p-4 bg-slate-800 rounded-xl border border-slate-700 text-sm text-slate-400">
        <span className="text-green-400 font-semibold">Key difference from Page Router:</span> Components are Server Components by default.
        Add <code className="text-green-300">&quot;use client&quot;</code> only when you need interactivity, browser APIs, or React hooks.
      </div>
    </div>
  );
}
