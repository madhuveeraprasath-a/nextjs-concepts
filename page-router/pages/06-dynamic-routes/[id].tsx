import Link from "next/link";
import { GetStaticPaths, GetStaticProps } from "next";

type Post = { id: string; title: string; content: string };

const posts: Post[] = [
  { id: "1", title: "Introduction to Page Router", content: "The Pages Router is the original Next.js routing system. Every file in the pages/ directory becomes a route automatically." },
  { id: "2", title: "getStaticPaths explained", content: "getStaticPaths tells Next.js which dynamic paths to pre-render at build time. Combined with getStaticProps, it enables fully static dynamic pages." },
  { id: "3", title: "Dynamic routes with fallback", content: "The fallback option in getStaticPaths controls what happens when a user visits a path that wasn't pre-rendered. Use 'blocking' for the best user experience." },
];

export default function PostPage({ post }: { post: Post }) {
  return (
    <div className="space-y-6">
      <Link href="/06-dynamic-routes" className="text-orange-400 text-sm hover:underline">← Back to Dynamic Routes</Link>
      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <div className="text-slate-500 text-xs font-mono mb-2">
          Post ID: <span className="text-orange-400">{post.id}</span> · URL: <span className="text-blue-400">/06-dynamic-routes/{post.id}</span>
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">{post.title}</h1>
        <p className="text-slate-400 leading-relaxed">{post.content}</p>
      </div>
      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-xs font-mono">
        <span className="text-orange-400">router.query.id</span> = <span className="text-blue-400">&quot;{post.id}&quot;</span> — received from getStaticPaths
      </div>
    </div>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  return {
    paths: posts.map(p => ({ params: { id: p.id } })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps = async ({ params }) => {
  const post = posts.find(p => p.id === params?.id);
  if (!post) return { notFound: true };
  return { props: { post } };
};
