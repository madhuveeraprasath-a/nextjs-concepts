import "@/styles/globals.css";
import type { AppProps } from "next/app";
import Link from "next/link";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <nav className="border-b border-slate-700 px-6 py-4 flex items-center gap-4 flex-wrap">
        <Link href="/" className="text-orange-400 font-bold text-lg hover:text-orange-300">
          🟠 Page Router
        </Link>
        <span className="text-slate-500 text-sm hidden sm:block">Next.js 12 · pages/ directory</span>
        <div className="ml-auto flex gap-3 flex-wrap text-xs">
          {[
            ["File Routing", "/01-file-routing"],
            ["_app & _document", "/02-app-document"],
            ["getStaticProps", "/03-get-static-props"],
            ["getServerSideProps", "/04-get-server-side-props"],
            ["API Routes", "/05-api-routes"],
            ["Dynamic Routes", "/06-dynamic-routes"],
            ["useRouter", "/07-use-router"],
            ["Link & Image", "/08-link-image"],
            ["Custom 404/500", "/09-custom-errors"],
            ["ISR", "/10-isr"],
          ].map(([label, href]) => (
            <Link key={href} href={href} className="text-slate-400 hover:text-orange-400 transition">
              {label}
            </Link>
          ))}
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Component {...pageProps} />
      </div>
    </div>
  );
}
