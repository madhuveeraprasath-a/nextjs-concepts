import Link from "next/link";

const posts = [
  { id: "1", title: "Introduction to Page Router" },
  { id: "2", title: "getStaticPaths explained" },
  { id: "3", title: "Dynamic routes with fallback" },
];

export default function DynamicRoutesPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔀 Dynamic Routes</h1>
        <p className="text-slate-400 mt-1">Use <code className="text-orange-400">[id].tsx</code> files and <code className="text-orange-400">getStaticPaths</code> for dynamic pages.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Code — getStaticPaths + getStaticProps</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// pages/blog/[id].tsx
export async function getStaticPaths() {
  const posts = await fetchPosts();

  return {
    paths: posts.map(p => ({ params: { id: p.id } })),
    fallback: false,     // 404 for unknown paths
    // fallback: true,   // generate on demand, show loading
    // fallback: 'blocking', // generate on demand, wait for HTML
  };
}

export async function getStaticProps({ params }) {
  const post = await fetchPost(params.id);
  return { props: { post } };
}

export default function BlogPost({ post }) {
  return <article>{post.title}</article>;
}`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Live demo — click a post</h2>
        <div className="space-y-2">
          {posts.map(post => (
            <Link key={post.id} href={`/06-dynamic-routes/${post.id}`}
              className="flex items-center justify-between p-3 bg-slate-700 hover:bg-slate-600 rounded-lg group transition">
              <span className="text-slate-200 text-sm">{post.title}</span>
              <span className="text-orange-400 text-xs group-hover:translate-x-1 transition-transform">/06-dynamic-routes/{post.id} →</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">fallback options explained</h2>
        <div className="space-y-2 text-xs text-slate-400">
          <div className="p-2 bg-slate-700 rounded"><code className="text-red-400">false</code> — only pre-generated paths work, others return 404</div>
          <div className="p-2 bg-slate-700 rounded"><code className="text-yellow-400">true</code> — unknown paths generate on-demand, show fallback UI while loading</div>
          <div className="p-2 bg-slate-700 rounded"><code className="text-green-400">&apos;blocking&apos;</code> — unknown paths generate on-demand, wait for HTML before showing</div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400"><code className="text-orange-300">getStaticPaths</code> tells Next.js which dynamic paths to pre-render. <code className="text-orange-300">fallback: &apos;blocking&apos;</code> is best for large datasets — pre-render popular pages, generate rest on demand.</span>
      </div>
    </div>
  );
}
