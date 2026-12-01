import Link from "next/link";

export default function NestedLayoutsPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🗂️ Nested Layouts</h1>
        <p className="text-slate-400 mt-1"><code className="text-green-400">layout.tsx</code> wraps child routes and persists across navigation — no remounting.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">How layouts nest</h2>
        <div className="space-y-2 font-mono text-sm">
          <div className="p-3 bg-slate-700 rounded-lg border-l-4 border-purple-500">
            <span className="text-purple-400">app/layout.tsx</span>
            <span className="text-slate-500 ml-2">← Root layout (wraps entire app)</span>
          </div>
          <div className="pl-6">
            <div className="p-3 bg-slate-700 rounded-lg border-l-4 border-blue-500">
              <span className="text-blue-400">app/dashboard/layout.tsx</span>
              <span className="text-slate-500 ml-2">← Dashboard layout (sidebar)</span>
            </div>
            <div className="pl-6 mt-2 space-y-2">
              <div className="p-3 bg-slate-700 rounded-lg border-l-4 border-green-500">
                <span className="text-green-400">app/dashboard/page.tsx</span>
                <span className="text-slate-500 ml-2">← /dashboard</span>
              </div>
              <div className="p-3 bg-slate-700 rounded-lg border-l-4 border-green-500">
                <span className="text-green-400">app/dashboard/settings/page.tsx</span>
                <span className="text-slate-500 ml-2">← /dashboard/settings</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Root Layout (required)</h2>
        <pre className="text-sm text-slate-300 bg-slate-900 p-4 rounded-lg overflow-x-auto">{`// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />        {/* Always shown */}
        {children}        {/* Page content */}
        <Footer />        {/* Always shown */}
      </body>
    </html>
  );
}`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Nested Layout Example</h2>
        <pre className="text-sm text-slate-300 bg-slate-900 p-4 rounded-lg overflow-x-auto">{`// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex">
      <Sidebar />         {/* Shared for all /dashboard/* routes */}
      <main>{children}</main>
    </div>
  );
}`}</pre>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 bg-green-900/20 border border-green-700 rounded-xl">
          <p className="text-green-400 font-semibold text-sm mb-2">✓ Layout advantages</p>
          <ul className="text-slate-400 text-xs space-y-1">
            <li>• Persists state across navigation</li>
            <li>• No remounting (better perf)</li>
            <li>• Can be a Server Component</li>
            <li>• Infinite nesting supported</li>
          </ul>
        </div>
        <div className="p-4 bg-blue-900/20 border border-blue-700 rounded-xl">
          <p className="text-blue-400 font-semibold text-sm mb-2">vs template.tsx</p>
          <ul className="text-slate-400 text-xs space-y-1">
            <li>• Remounts on every navigation</li>
            <li>• Fresh state each time</li>
            <li>• Use for enter/exit animations</li>
            <li>• useEffect runs on each nav</li>
          </ul>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm font-mono">
        <span className="text-green-400">Key point:</span>{" "}
        <span className="text-slate-400">Layouts do NOT re-render when their children change — only the page segment updates. This is what makes navigation feel instant.</span>
      </div>
    </div>
  );
}
