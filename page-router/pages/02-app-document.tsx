import Link from "next/link";

export default function AppDocumentPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">📄 _app.tsx & _document.tsx</h1>
        <p className="text-slate-400 mt-1">The two special files that control the global wrapper and HTML shell in Pages Router.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">_app.tsx — Global App Wrapper</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-3">{`// pages/_app.tsx
import type { AppProps } from "next/app";
import "@/styles/globals.css"; // global CSS goes here

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Navbar />              {/* shown on every page */}
      <Component {...pageProps} />  {/* current page */}
      <Footer />              {/* shown on every page */}
    </>
  );
}`}</pre>
        <div className="space-y-2 text-sm text-slate-400">
          <p>✅ Persist layout between page changes</p>
          <p>✅ Keep state when navigating</p>
          <p>✅ Add global CSS imports</p>
          <p>✅ Inject data into pages via <code className="text-orange-400">pageProps</code></p>
          <p>✅ Wrap with Context providers</p>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">_document.tsx — HTML Shell</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-3">{`// pages/_document.tsx
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Custom fonts, meta tags, etc. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </Head>
      <body className="bg-white">
        <Main />        {/* app renders here */}
        <NextScript />  {/* Next.js scripts */}
      </body>
    </Html>
  );
}`}</pre>
        <div className="space-y-2 text-sm text-slate-400">
          <p>✅ Set <code className="text-orange-400">lang</code> attribute on <code className="text-orange-400">&lt;html&gt;</code></p>
          <p>✅ Add custom fonts via link tags</p>
          <p>✅ Add body className</p>
          <p>⚠️ Only renders on server — no React state or events</p>
          <p>⚠️ Not re-rendered on client navigation</p>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">_app vs _document vs App Router layout</h2>
        <div className="grid grid-cols-3 gap-3 text-xs">
          <div className="p-3 bg-orange-900/20 border border-orange-700 rounded-lg">
            <p className="text-orange-400 font-semibold mb-1">_app.tsx</p>
            <p className="text-slate-400">React component wrapper. Runs on client + server. Can use hooks.</p>
          </div>
          <div className="p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
            <p className="text-blue-400 font-semibold mb-1">_document.tsx</p>
            <p className="text-slate-400">HTML document shell. Server only. Cannot use hooks or events.</p>
          </div>
          <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 font-semibold mb-1">app/layout.tsx</p>
            <p className="text-slate-400">App Router equivalent — combines both. Includes html & body tags.</p>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400"><code className="text-orange-300">_app.tsx</code> is where you add global providers and layouts. <code className="text-orange-300">_document.tsx</code> is where you customize the raw HTML. In App Router, <code className="text-green-300">layout.tsx</code> replaces both.</span>
      </div>
    </div>
  );
}
