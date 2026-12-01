import Link from "next/link";

export default function LoadingErrorPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔄 Loading & Error UI</h1>
        <p className="text-slate-400 mt-1">Automatic Suspense boundaries via <code className="text-green-400">loading.tsx</code> and error catching via <code className="text-green-400">error.tsx</code>.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">loading.tsx — instant loading UI</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-4">{`// app/dashboard/loading.tsx
export default function Loading() {
  return (
    <div className="flex items-center gap-2">
      <Spinner />
      <span>Loading dashboard...</span>
    </div>
  );
}
// Next.js wraps the page in <Suspense fallback={<Loading />}> automatically`}</pre>
        <div className="p-4 bg-slate-700 rounded-lg flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-green-400 border-t-transparent rounded-full animate-spin shrink-0" />
          <span className="text-slate-300 text-sm">This is what your loading.tsx looks like</span>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">error.tsx — error boundary</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-4">{`"use client"; // Error components must be Client Components

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;   // retry the failed render
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}`}</pre>
        <div className="p-4 bg-red-900/30 border border-red-700 rounded-lg">
          <p className="text-red-400 font-semibold text-sm">⚠ Something went wrong!</p>
          <p className="text-slate-400 text-xs mt-1">This is what your error.tsx looks like</p>
          <button className="mt-2 px-3 py-1 bg-red-700 hover:bg-red-600 rounded text-white text-xs">Try again</button>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Hierarchy — files closest to the error win</h2>
        <div className="font-mono text-xs space-y-1 text-slate-400">
          <p><span className="text-purple-400">app/layout.tsx</span> <span className="text-slate-600">← root</span></p>
          <p className="pl-4"><span className="text-green-400">app/loading.tsx</span> <span className="text-slate-600">← app-wide loading</span></p>
          <p className="pl-4"><span className="text-red-400">app/error.tsx</span> <span className="text-slate-600">← app-wide error</span></p>
          <p className="pl-8"><span className="text-green-400">app/dashboard/loading.tsx</span> <span className="text-slate-600">← dashboard loading (overrides)</span></p>
          <p className="pl-8"><span className="text-red-400">app/dashboard/error.tsx</span> <span className="text-slate-600">← dashboard error (overrides)</span></p>
          <p className="pl-12"><span className="text-blue-400">app/dashboard/page.tsx</span></p>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400"><code className="text-green-300">loading.tsx</code> wraps the page in Suspense automatically. <code className="text-green-300">error.tsx</code> must be a Client Component because it uses the <code className="text-green-300">reset</code> callback.</span>
      </div>
    </div>
  );
}
