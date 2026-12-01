import Link from "next/link";

export default function RouteGroupsPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">📦 Route Groups</h1>
        <p className="text-slate-400 mt-1">Use <code className="text-green-400">(folder)</code> to organize routes without affecting the URL path.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Structure vs URL</h2>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <p className="text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">File Structure</p>
            <div className="font-mono text-xs space-y-1 text-slate-300">
              <p>app/</p>
              <p className="pl-4 text-yellow-400">(marketing)/</p>
              <p className="pl-8">page.tsx</p>
              <p className="pl-8">about/page.tsx</p>
              <p className="pl-8 text-purple-400">layout.tsx <span className="text-slate-500">← marketing layout</span></p>
              <p className="pl-4 text-blue-400">(dashboard)/</p>
              <p className="pl-8">home/page.tsx</p>
              <p className="pl-8">settings/page.tsx</p>
              <p className="pl-8 text-purple-400">layout.tsx <span className="text-slate-500">← dashboard layout</span></p>
            </div>
          </div>
          <div>
            <p className="text-slate-400 text-xs font-semibold mb-2 uppercase tracking-wider">URLs (group name hidden)</p>
            <div className="font-mono text-xs space-y-1 text-slate-300">
              <p className="text-green-400">/</p>
              <p className="text-green-400">/about</p>
              <p className="text-slate-600">↑ uses marketing layout</p>
              <p className="mt-2 text-blue-400">/home</p>
              <p className="text-blue-400">/settings</p>
              <p className="text-slate-600">↑ uses dashboard layout</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Use cases for Route Groups</h2>
        <div className="space-y-3">
          {[
            { title: "Separate layouts", desc: "Marketing pages with hero layout vs dashboard with sidebar — without affecting URLs", example: "(marketing)/ and (dashboard)/" },
            { title: "Organize by team", desc: "Different teams own different sections of the app", example: "(auth)/, (shop)/, (blog)/" },
            { title: "Multiple root layouts", desc: "Each group can have its own root layout.tsx", example: "(with-nav)/layout.tsx vs (bare)/layout.tsx" },
            { title: "Opt-in features", desc: "Apply middleware or specific configs to a subset of routes", example: "(protected)/ — requires auth" },
          ].map(({ title, desc, example }) => (
            <div key={title} className="p-3 bg-slate-700 rounded-lg">
              <p className="text-white font-semibold text-sm">{title}</p>
              <p className="text-slate-400 text-xs mt-0.5">{desc}</p>
              <code className="text-green-400 text-xs">{example}</code>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">Parentheses <code className="text-green-300">(group)</code> tell Next.js: &quot;organize these files but do NOT include the folder name in the URL.&quot; The URL is determined only by the actual folder names outside of groups.</span>
      </div>
    </div>
  );
}
