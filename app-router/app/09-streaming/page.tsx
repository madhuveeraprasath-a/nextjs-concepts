import Link from "next/link";
import { Suspense } from "react";

// Simulate slow data fetch
async function SlowComponent({ delay, label }: { delay: number; label: string }) {
  await new Promise(r => setTimeout(r, delay));
  return (
    <div className="p-4 bg-green-900/20 border border-green-700 rounded-lg">
      <p className="text-green-400 font-semibold text-sm">✅ {label}</p>
      <p className="text-slate-400 text-xs mt-1">Loaded after {delay}ms simulated delay</p>
    </div>
  );
}

function Skeleton({ label }: { label: string }) {
  return (
    <div className="p-4 bg-slate-700 rounded-lg animate-pulse">
      <div className="h-4 bg-slate-600 rounded w-32 mb-2" />
      <div className="h-3 bg-slate-600 rounded w-48" />
      <p className="text-slate-500 text-xs mt-2">Loading {label}...</p>
    </div>
  );
}

export default function StreamingPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🌊 Streaming with Suspense</h1>
        <p className="text-slate-400 mt-1">Stream UI progressively — fast parts show immediately while slow parts load.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-2">Live Demo — components stream in independently</h2>
        <p className="text-slate-500 text-xs mb-4">Refresh to see the streaming effect. Each component loads independently.</p>
        <div className="space-y-3">
          <Suspense fallback={<Skeleton label="User Profile" />}>
            <SlowComponent delay={500} label="User Profile (500ms)" />
          </Suspense>
          <Suspense fallback={<Skeleton label="Analytics" />}>
            <SlowComponent delay={1500} label="Analytics Dashboard (1500ms)" />
          </Suspense>
          <Suspense fallback={<Skeleton label="Recommendations" />}>
            <SlowComponent delay={2500} label="Recommendations (2500ms)" />
          </Suspense>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">How it works</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// Without streaming — wait for ALL data before showing anything
export default async function Page() {
  const user = await fetchUser();      // 500ms
  const posts = await fetchPosts();    // 1500ms
  // User waits 2000ms for ANYTHING to show
  return <div>...</div>;
}

// With streaming — show fast parts immediately
export default function Page() {
  return (
    <div>
      <Suspense fallback={<UserSkeleton />}>
        <UserProfile />     {/* streams in at 500ms */}
      </Suspense>
      <Suspense fallback={<PostsSkeleton />}>
        <PostsList />       {/* streams in at 1500ms */}
      </Suspense>
    </div>
  );
}`}</pre>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">Streaming with Suspense means the server sends HTML in chunks as data resolves. Users see content progressively instead of waiting for the slowest data fetch. <code className="text-green-300">loading.tsx</code> does this automatically for entire pages.</span>
      </div>
    </div>
  );
}
