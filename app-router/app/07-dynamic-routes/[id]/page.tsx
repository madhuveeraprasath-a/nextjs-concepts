import Link from "next/link";

const posts: Record<string, { title: string; content: string }> = {
  "1": { title: "Getting started with Next.js App Router", content: "The App Router introduces a new paradigm for building Next.js applications. With Server Components, nested layouts, and streaming, it offers a powerful and flexible way to build modern web apps." },
  "2": { title: "Understanding Server Components", content: "Server Components render on the server and send HTML to the client. They can be async, access databases directly, and ship zero JavaScript to the browser." },
  "3": { title: "Mastering Dynamic Routes", content: "Dynamic routes use [param] folder notation. Combined with generateStaticParams, you can pre-render hundreds of pages at build time for optimal performance." },
};

export function generateStaticParams() {
  return [{ id: "1" }, { id: "2" }, { id: "3" }];
}

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = posts[id];

  if (!post) {
    return (
      <div className="space-y-4">
        <Link href="/07-dynamic-routes" className="text-green-400 text-sm hover:underline">← Back to Dynamic Routes</Link>
        <div className="p-6 bg-red-900/20 border border-red-700 rounded-xl">
          <p className="text-red-400 font-semibold">Post not found</p>
          <p className="text-slate-400 text-sm mt-1">No post with id: <code className="text-red-300">{id}</code></p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link href="/07-dynamic-routes" className="text-green-400 text-sm hover:underline">← Back to Dynamic Routes</Link>
      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <div className="text-slate-500 text-xs font-mono mb-2">Post ID: <span className="text-green-400">{id}</span> · URL: <span className="text-blue-400">/07-dynamic-routes/{id}</span></div>
        <h1 className="text-2xl font-bold text-white mb-3">{post.title}</h1>
        <p className="text-slate-400 leading-relaxed">{post.content}</p>
      </div>
      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-xs font-mono">
        <span className="text-green-400">params.id</span> = <span className="text-orange-400">&quot;{id}&quot;</span> — received from the URL segment
      </div>
    </div>
  );
}
