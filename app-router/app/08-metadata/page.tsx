import Link from "next/link";
import type { Metadata } from "next";

// Static metadata export
export const metadata: Metadata = {
  title: "Metadata API — Next.js App Router Concepts",
  description: "Learn how to use the Metadata API for SEO in Next.js App Router",
  openGraph: {
    title: "Metadata API Demo",
    description: "SEO made easy with Next.js",
    type: "website",
  },
};

export default function MetadataPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🏷️ Metadata API</h1>
        <p className="text-slate-400 mt-1">Export <code className="text-green-400">metadata</code> or <code className="text-green-400">generateMetadata</code> from any page or layout for SEO.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">1. Static Metadata</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// app/about/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about our company",
  openGraph: {
    title: "About Us",
    description: "Learn about our company",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us",
  },
};`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">2. Dynamic Metadata (based on data)</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// app/blog/[id]/page.tsx
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const post = await fetchPost(id);

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      images: [post.coverImage],
    },
  };
}`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">3. Title templates</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// app/layout.tsx
export const metadata: Metadata = {
  title: {
    template: "%s | My App",   // child pages fill %s
    default: "My App",          // fallback if no title set
  },
};

// app/about/page.tsx
export const metadata: Metadata = {
  title: "About",   // → "About | My App"
};`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">What you can set</h2>
        <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
          {["title", "description", "openGraph", "twitter", "robots", "icons", "manifest", "keywords", "authors", "viewport", "canonical", "alternates"].map(key => (
            <div key={key} className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
              <code className="text-green-400">{key}</code>
            </div>
          ))}
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">Metadata is merged from parent layouts down to pages. Child metadata overrides parent. <code className="text-green-300">generateMetadata</code> can be async — fetch data to build dynamic SEO tags.</span>
      </div>
    </div>
  );
}
