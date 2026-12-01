import Link from "next/link";

export default function DynamicRoutesPage() {
  const posts = [
    { id: "1", title: "Getting started with Next.js App Router" },
    { id: "2", title: "Understanding Server Components" },
    { id: "3", title: "Mastering Dynamic Routes" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔀 Dynamic Routes</h1>
        <p className="text-slate-400 mt-1">Use <code className="text-green-400">[id]</code> folders to create dynamic segments in the URL.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Route types</h2>
        <div className="space-y-3 font-mono text-sm">
          {[
            { pattern: "app/blog/[id]/page.tsx", url: "/blog/42", desc: "Single dynamic segment" },
            { pattern: "app/shop/[...slug]/page.tsx", url: "/shop/a/b/c", desc: "Catch-all (requires segment)" },
            { pattern: "app/shop/[[...slug]]/page.tsx", url: "/shop OR /shop/a/b", desc: "Optional catch-all" },
          ].map(({ pattern, url, desc }) => (
            <div key={pattern} className="p-3 bg-slate-700 rounded-lg">
              <span className="text-green-400">{pattern}</span>
              <div className="flex gap-3 mt-1 text-xs">
                <span className="text-blue-400">→ {url}</span>
                <span className="text-slate-500">// {desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Live demo — click a post</h2>
        <div className="space-y-2">
          {posts.map(post => (
            <Link key={post.id} href={`/07-dynamic-routes/${post.id}`}
              className="flex items-center justify-between p-3 bg-slate-700 hover:bg-slate-600 rounded-lg group transition">
              <span className="text-slate-200 text-sm">{post.title}</span>
              <span className="text-green-400 text-xs group-hover:translate-x-1 transition-transform">/07-dynamic-routes/{post.id} →</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">generateStaticParams — pre-render at build time</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// app/blog/[id]/page.tsx

export async function generateStaticParams() {
  const posts = await fetch('/api/posts').then(r => r.json());

  return posts.map((post: { id: string }) => ({
    id: post.id,       // generates /blog/1, /blog/2, etc.
  }));
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await fetchPost(id);
  return <article>{post.title}</article>;
}`}</pre>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">In Next.js 15, <code className="text-green-300">params</code> is a Promise — always <code className="text-green-300">await params</code>. Use <code className="text-green-300">generateStaticParams</code> to pre-render dynamic routes at build time for best performance.</span>
      </div>
    </div>
  );
}
