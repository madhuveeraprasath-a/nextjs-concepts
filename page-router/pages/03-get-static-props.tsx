import Link from "next/link";
import { GetStaticProps } from "next";

type Post = { id: number; title: string; body: string };

export default function GetStaticPropsPage({ posts, buildTime }: { posts: Post[]; buildTime: string }) {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🏗️ getStaticProps</h1>
        <p className="text-slate-400 mt-1">Fetch data at <strong>build time</strong>. Page is pre-rendered as static HTML — fastest possible delivery.</p>
      </div>

      <div className="p-4 bg-slate-800 rounded-xl border border-orange-700 border-l-4">
        <p className="text-orange-400 text-xs font-semibold uppercase tracking-wider mb-1">Build-time data</p>
        <p className="text-slate-400 text-sm">Page built at: <code className="text-orange-300">{buildTime}</code></p>
        <p className="text-slate-500 text-xs mt-1">This timestamp is from when getStaticProps ran — not when you loaded the page</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Code</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// pages/blog.tsx
export async function getStaticProps() {
  const posts = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=3'
  ).then(r => r.json());

  return {
    props: { posts },        // passed to page component
    revalidate: 60,          // ISR: regenerate every 60s
    // notFound: true,       // show 404
    // redirect: { destination: '/other' }
  };
}

export default function Blog({ posts }) {
  return posts.map(p => <div>{p.title}</div>);
}`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Posts from getStaticProps</h2>
        <div className="space-y-2">
          {posts.map(post => (
            <div key={post.id} className="p-3 bg-slate-700 rounded-lg">
              <p className="text-white text-sm font-semibold truncate">{post.title}</p>
              <p className="text-slate-400 text-xs mt-1 line-clamp-2">{post.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">When to use getStaticProps</h2>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 font-semibold mb-1">✓ Good for</p>
            <ul className="text-slate-400 space-y-1"><li>• Blog posts, docs</li><li>• Marketing pages</li><li>• Data that doesn&apos;t change often</li><li>• Public content (no auth needed)</li></ul>
          </div>
          <div className="p-3 bg-red-900/20 border border-red-700 rounded-lg">
            <p className="text-red-400 font-semibold mb-1">✗ Avoid for</p>
            <ul className="text-slate-400 space-y-1"><li>• User-specific data</li><li>• Real-time content</li><li>• Data requiring auth headers</li><li>• Frequently changing data</li></ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400"><code className="text-orange-300">getStaticProps</code> runs at build time on the server. The result is cached as static HTML. Add <code className="text-orange-300">revalidate</code> to enable ISR (Incremental Static Regeneration).</span>
      </div>
    </div>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const posts = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3").then(r => r.json());
  return {
    props: { posts, buildTime: new Date().toISOString() },
    revalidate: 60,
  };
};
