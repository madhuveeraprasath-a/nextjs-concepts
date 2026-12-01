import Link from "next/link";

export default function ParallelRoutesPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔱 Parallel Routes</h1>
        <p className="text-slate-400 mt-1">Render multiple pages simultaneously in the same layout using <code className="text-green-400">@slot</code> convention.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Folder structure</h2>
        <div className="font-mono text-xs space-y-1 text-slate-300">
          <p>app/dashboard/</p>
          <p className="pl-4 text-green-400">layout.tsx <span className="text-slate-500">← receives @team and @analytics as props</span></p>
          <p className="pl-4 text-blue-400">@team/</p>
          <p className="pl-8">page.tsx <span className="text-slate-500">← rendered in team slot</span></p>
          <p className="pl-4 text-purple-400">@analytics/</p>
          <p className="pl-8">page.tsx <span className="text-slate-500">← rendered in analytics slot</span></p>
          <p className="pl-4">page.tsx <span className="text-slate-500">← default page content</span></p>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Layout receives slots as props</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
  team,       // ← @team slot
  analytics,  // ← @analytics slot
}: {
  children: React.ReactNode;
  team: React.ReactNode;
  analytics: React.ReactNode;
}) {
  return (
    <div>
      {children}
      <div className="grid grid-cols-2 gap-4">
        {team}        {/* renders @team/page.tsx */}
        {analytics}   {/* renders @analytics/page.tsx */}
      </div>
    </div>
  );
}`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Visual demo — parallel slots</h2>
        <div className="border border-slate-600 rounded-xl overflow-hidden">
          <div className="p-3 bg-slate-700 border-b border-slate-600">
            <span className="text-slate-400 text-xs font-mono">dashboard/layout.tsx</span>
          </div>
          <div className="p-4">
            <div className="p-3 bg-slate-700 rounded-lg mb-3 text-center text-slate-300 text-sm">children (page.tsx)</div>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-blue-900/40 border border-blue-700 rounded-lg text-center">
                <p className="text-blue-400 text-xs font-semibold">@team slot</p>
                <p className="text-slate-400 text-xs mt-1">Team members panel</p>
              </div>
              <div className="p-3 bg-purple-900/40 border border-purple-700 rounded-lg text-center">
                <p className="text-purple-400 text-xs font-semibold">@analytics slot</p>
                <p className="text-slate-400 text-xs mt-1">Analytics panel</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Use cases</h2>
        <div className="space-y-2 text-sm text-slate-400">
          <p>• <span className="text-slate-200">Split views</span> — inbox list + selected email side by side</p>
          <p>• <span className="text-slate-200">Modals</span> — intercepting routes with <code className="text-green-400">@modal</code> slot</p>
          <p>• <span className="text-slate-200">Dashboards</span> — independent panels with their own loading/error states</p>
          <p>• <span className="text-slate-200">Tabs</span> — each tab is a separate route with its own URL</p>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">Parallel routes allow each slot to have its own <code className="text-green-300">loading.tsx</code> and <code className="text-green-300">error.tsx</code>. Each slot loads and fails independently.</span>
      </div>
    </div>
  );
}
