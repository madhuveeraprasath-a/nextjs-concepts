import Link from "next/link";

export default function FileRoutingPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">📁 File-based Routing (Pages Router)</h1>
        <p className="text-slate-400 mt-1">Every file inside <code className="text-orange-400">pages/</code> automatically becomes a route.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">File → URL mapping</h2>
        <div className="font-mono text-sm space-y-1">
          {[
            { file: "pages/index.tsx", url: "/", note: "Home page" },
            { file: "pages/about.tsx", url: "/about", note: "About page" },
            { file: "pages/blog/index.tsx", url: "/blog", note: "Blog list" },
            { file: "pages/blog/[id].tsx", url: "/blog/123", note: "Dynamic blog post" },
            { file: "pages/shop/[...slug].tsx", url: "/shop/a/b/c", note: "Catch-all route" },
            { file: "pages/404.tsx", url: "/anything-not-found", note: "Custom 404" },
            { file: "pages/api/users.ts", url: "/api/users", note: "API endpoint (no UI)" },
          ].map(({ file, url, note }) => (
            <div key={file} className="flex flex-wrap items-center gap-2 p-2 rounded hover:bg-slate-700">
              <span className="text-orange-400 min-w-64">{file}</span>
              <span className="text-slate-500">→</span>
              <span className="text-blue-400 min-w-32">{url}</span>
              <span className="text-slate-500 text-xs">// {note}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Special files in Pages Router</h2>
        <div className="space-y-3">
          {[
            { file: "pages/_app.tsx", desc: "Global wrapper — persists layout, global CSS, state across pages" },
            { file: "pages/_document.tsx", desc: "Customize HTML shell — <html>, <head>, <body> tags" },
            { file: "pages/_error.tsx", desc: "Custom error page for all errors" },
            { file: "pages/404.tsx", desc: "Custom 404 not found page" },
            { file: "pages/500.tsx", desc: "Custom 500 server error page" },
            { file: "pages/api/*.ts", desc: "API routes — serverless functions, no UI" },
          ].map(({ file, desc }) => (
            <div key={file} className="flex gap-4 items-start">
              <code className="text-orange-400 text-sm min-w-48 shrink-0">{file}</code>
              <span className="text-slate-400 text-sm">{desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">App Router vs Page Router — routing comparison</h2>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <p className="text-orange-400 font-semibold mb-2">🟠 Pages Router</p>
            <ul className="text-slate-400 space-y-1">
              <li>• <code>pages/about.tsx</code> → /about</li>
              <li>• <code>pages/blog/[id].tsx</code> → /blog/:id</li>
              <li>• File IS the route</li>
              <li>• All files in pages/ are routes</li>
            </ul>
          </div>
          <div>
            <p className="text-green-400 font-semibold mb-2">🟢 App Router</p>
            <ul className="text-slate-400 space-y-1">
              <li>• <code>app/about/page.tsx</code> → /about</li>
              <li>• <code>app/blog/[id]/page.tsx</code> → /blog/:id</li>
              <li>• Folder is the route, file is the UI</li>
              <li>• Only page.tsx makes a public route</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">In Pages Router, every <code className="text-orange-300">.tsx</code> file in <code className="text-orange-300">pages/</code> becomes a route automatically — except files starting with <code className="text-orange-300">_</code> (underscore) which are special.</span>
      </div>
    </div>
  );
}
