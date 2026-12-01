import Link from "next/link";

const concepts = [
  { id: "01-file-routing", title: "File-based Routing", emoji: "📁", desc: "pages/ folder, index.tsx, automatic routing" },
  { id: "02-app-document", title: "_app & _document", emoji: "📄", desc: "Global wrapper, HTML shell customization" },
  { id: "03-get-static-props", title: "getStaticProps", emoji: "🏗️", desc: "Build-time data fetching, SSG" },
  { id: "04-get-server-side-props", title: "getServerSideProps", emoji: "🖥️", desc: "Per-request server-side rendering, SSR" },
  { id: "05-api-routes", title: "API Routes", emoji: "🔌", desc: "pages/api/ — serverless API endpoints" },
  { id: "06-dynamic-routes", title: "Dynamic Routes", emoji: "🔀", desc: "[id].tsx, getStaticPaths, fallback" },
  { id: "07-use-router", title: "useRouter Hook", emoji: "🧭", desc: "Navigation, query params, router events" },
  { id: "08-link-image", title: "Link & Image", emoji: "🖼️", desc: "next/link prefetch, next/image optimization" },
  { id: "09-custom-errors", title: "Custom 404 & 500", emoji: "🚨", desc: "404.tsx, 500.tsx — custom error pages" },
  { id: "10-isr", title: "ISR — Incremental Static Regeneration", emoji: "🔃", desc: "revalidate — static pages that update" },
];

export default function Home() {
  return (
    <div>
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-900/40 border border-orange-700 rounded-full text-orange-400 text-xs font-semibold mb-4">
          🟠 Page Router · pages/ directory · Next.js 12 & below
        </div>
        <h1 className="text-4xl font-bold text-white mb-2">Page Router Concepts</h1>
        <p className="text-slate-400">The classic Next.js router. All components are client components. Data fetching via getStaticProps / getServerSideProps.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {concepts.map((c, i) => (
          <Link key={c.id} href={`/${c.id}`}
            className="group p-5 rounded-xl border border-slate-700 bg-slate-800 hover:border-orange-500 transition-all">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{c.emoji}</span>
              <div>
                <div className="text-slate-500 text-xs font-mono mb-0.5">#{String(i + 1).padStart(2, "0")}</div>
                <div className="font-bold text-white group-hover:text-orange-400 transition-colors">{c.title}</div>
                <div className="text-slate-400 text-sm mt-0.5">{c.desc}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8 p-4 bg-slate-800 rounded-xl border border-slate-700 text-sm text-slate-400">
        <span className="text-orange-400 font-semibold">Key difference from App Router:</span> All components run on the client. Data fetching happens via special exported functions like{" "}
        <code className="text-orange-300">getStaticProps</code> and <code className="text-orange-300">getServerSideProps</code>.
      </div>
    </div>
  );
}
