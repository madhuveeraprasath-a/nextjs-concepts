import Link from "next/link";
import { useRouter } from "next/router";

export default function UseRouterPage() {
  const router = useRouter();

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🧭 useRouter Hook</h1>
        <p className="text-slate-400 mt-1">Access routing information and programmatically navigate in Pages Router.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-orange-700 border-l-4">
        <h2 className="font-semibold text-white mb-3">Current router state</h2>
        <div className="font-mono text-xs space-y-2">
          {[
            { key: "pathname", value: router.pathname },
            { key: "asPath", value: router.asPath },
            { key: "query", value: JSON.stringify(router.query) },
            { key: "locale", value: router.locale ?? "none" },
            { key: "isReady", value: String(router.isReady) },
          ].map(({ key, value }) => (
            <div key={key} className="flex gap-3">
              <span className="text-orange-400 min-w-24">{key}:</span>
              <span className="text-slate-300">{value}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Programmatic navigation</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          <button onClick={() => router.push("/")}
            className="px-3 py-2 bg-orange-700 hover:bg-orange-600 rounded-lg text-white text-sm">
            router.push(&apos;/&apos;)
          </button>
          <button onClick={() => router.push({ pathname: "/07-use-router", query: { tab: "demo", id: "42" } })}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm">
            push with query
          </button>
          <button onClick={() => router.replace("/")}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm">
            router.replace
          </button>
          <button onClick={() => router.back()}
            className="px-3 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm">
            router.back()
          </button>
        </div>
        <p className="text-slate-500 text-xs">Watch the URL bar change when you click the buttons above</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Common useRouter patterns</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`const router = useRouter();

// Read query params
const { id, tab } = router.query;

// Navigate
router.push('/dashboard');
router.push({ pathname: '/blog/[id]', query: { id: 42 } });

// Replace (no history entry)
router.replace('/login');

// Go back
router.back();

// Router events (page load progress bar)
router.events.on('routeChangeStart', handleStart);
router.events.on('routeChangeComplete', handleComplete);
router.events.off('routeChangeStart', handleStart); // cleanup`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">useRouter vs usePathname (App Router)</h2>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-orange-900/20 border border-orange-700 rounded-lg">
            <p className="text-orange-400 font-semibold mb-1">Pages Router</p>
            <pre className="text-slate-400">{`import { useRouter } from 'next/router';
const router = useRouter();
router.pathname // /blog/[id]
router.query.id // '42'
router.push('/other')`}</pre>
          </div>
          <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 font-semibold mb-1">App Router</p>
            <pre className="text-slate-400">{`import { usePathname, useRouter,
  useSearchParams } from 'next/navigation';
const path = usePathname(); // /blog/42
const router = useRouter();
router.push('/other')`}</pre>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">In Pages Router, <code className="text-orange-300">useRouter</code> does everything. In App Router, it&apos;s split into <code className="text-green-300">useRouter</code>, <code className="text-green-300">usePathname</code>, and <code className="text-green-300">useSearchParams</code> for better performance.</span>
      </div>
    </div>
  );
}
