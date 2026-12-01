import Link from "next/link";

export default function FileRoutingPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">📁 File-based Routing</h1>
        <p className="text-slate-400 mt-1">Every <code className="text-green-400">page.tsx</code> inside <code className="text-green-400">app/</code> automatically becomes a route.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Folder Structure → URL mapping</h2>
        <div className="font-mono text-sm space-y-1">
          {[
            { file: "app/page.tsx", url: "/", note: "Home page" },
            { file: "app/about/page.tsx", url: "/about", note: "About page" },
            { file: "app/blog/page.tsx", url: "/blog", note: "Blog list" },
            { file: "app/blog/[id]/page.tsx", url: "/blog/123", note: "Dynamic blog post" },
            { file: "app/shop/[...slug]/page.tsx", url: "/shop/a/b/c", note: "Catch-all route" },
            { file: "app/(auth)/login/page.tsx", url: "/login", note: "Route group — (auth) not in URL" },
          ].map(({ file, url, note }) => (
            <div key={file} className="flex flex-wrap items-center gap-2 p-2 rounded hover:bg-slate-700">
              <span className="text-green-400 min-w-64">{file}</span>
              <span className="text-slate-500">→</span>
              <span className="text-blue-400 min-w-32">{url}</span>
              <span className="text-slate-500 text-xs">// {note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Special Files in App Router</h2>
        <div className="space-y-3">
          {[
            { file: "page.tsx", desc: "The UI for a route segment — makes the route public" },
            { file: "layout.tsx", desc: "Shared UI that wraps child pages — persists on navigation" },
            { file: "loading.tsx", desc: "Automatic Suspense fallback while page loads" },
            { file: "error.tsx", desc: "Error boundary for the route segment" },
            { file: "not-found.tsx", desc: "Rendered when notFound() is called" },
            { file: "template.tsx", desc: "Like layout but re-mounts on navigation" },
            { file: "route.ts", desc: "API endpoint (GET, POST, etc.) — no UI" },
          ].map(({ file, desc }) => (
            <div key={file} className="flex gap-4 items-start">
              <code className="text-green-400 text-sm min-w-36 shrink-0">{file}</code>
              <span className="text-slate-400 text-sm">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm font-mono">
        <span className="text-green-400">Key point:</span>{" "}
        <span className="text-slate-400">Only <code className="text-green-300">page.tsx</code> makes a route publicly accessible. Other files in the same folder are co-located components — not routes.</span>
      </div>
    </div>
  );
}
