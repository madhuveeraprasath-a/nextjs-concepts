import Link from "next/link";
import { GetStaticProps } from "next";

export default function ISRPage({ buildTime, revalidateSeconds }: { buildTime: string; revalidateSeconds: number }) {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔃 ISR — Incremental Static Regeneration</h1>
        <p className="text-slate-400 mt-1">Static pages that automatically update in the background — the best of SSG and SSR.</p>
      </div>

      <div className="p-4 bg-slate-800 rounded-xl border border-orange-700 border-l-4">
        <p className="text-orange-400 text-xs font-semibold uppercase tracking-wider mb-1">Page built at</p>
        <p className="text-white font-mono text-sm">{buildTime}</p>
        <p className="text-slate-500 text-xs mt-1">Revalidates every <span className="text-orange-300">{revalidateSeconds}s</span> in the background</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">How ISR works</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// pages/blog.tsx
export async function getStaticProps() {
  const posts = await fetchPosts();

  return {
    props: { posts },
    revalidate: 60,  // ← ISR: regenerate at most every 60s
  };
}
// 1. First request → serves pre-built static HTML (fast!)
// 2. After 60s → next request triggers background regen
// 3. New HTML generated → subsequent requests get fresh page
// 4. Old page served until new one is ready`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">On-demand ISR (Next.js 12.1+)</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// pages/api/revalidate.ts
export default async function handler(req, res) {
  // Verify secret token
  if (req.query.secret !== process.env.REVALIDATE_TOKEN) {
    return res.status(401).json({ message: "Invalid token" });
  }

  try {
    // Revalidate specific path immediately
    await res.revalidate('/blog');
    return res.json({ revalidated: true });
  } catch (err) {
    return res.status(500).send('Error revalidating');
  }
}
// Trigger: GET /api/revalidate?secret=YOUR_TOKEN`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">SSG vs ISR vs SSR comparison</h2>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
            <p className="text-blue-400 font-semibold mb-2">SSG (no revalidate)</p>
            <ul className="text-slate-400 space-y-1">
              <li>⚡ Fastest</li>
              <li>📦 Served from CDN</li>
              <li>❌ Never updates</li>
              <li>✓ Marketing pages</li>
            </ul>
          </div>
          <div className="p-3 bg-orange-900/20 border border-orange-700 rounded-lg">
            <p className="text-orange-400 font-semibold mb-2">ISR (revalidate: N)</p>
            <ul className="text-slate-400 space-y-1">
              <li>⚡ Fast (cached)</li>
              <li>🔄 Updates periodically</li>
              <li>✅ Best of both worlds</li>
              <li>✓ Blog, catalog</li>
            </ul>
          </div>
          <div className="p-3 bg-purple-900/20 border border-purple-700 rounded-lg">
            <p className="text-purple-400 font-semibold mb-2">SSR (getServerSideProps)</p>
            <ul className="text-slate-400 space-y-1">
              <li>🐢 Slower</li>
              <li>🆕 Always fresh</li>
              <li>🔐 Access to cookies</li>
              <li>✓ Dashboard, auth</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">ISR = static speed + dynamic freshness. The page serves stale content while regenerating in the background. Use <code className="text-orange-300">revalidate: 0</code> to disable caching entirely.</span>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  return {
    props: {
      buildTime: new Date().toISOString(),
      revalidateSeconds: 60,
    },
    revalidate: 60,
  };
};
