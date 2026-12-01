import Link from "next/link";

export default function CustomErrorsPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🚨 Custom 404 & 500 Pages</h1>
        <p className="text-slate-400 mt-1">Create custom error pages by adding <code className="text-orange-400">404.tsx</code> and <code className="text-orange-400">500.tsx</code> in the pages directory.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">pages/404.tsx — Not Found</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-4">{`// pages/404.tsx
export default function Custom404() {
  return (
    <div>
      <h1>404 — Page Not Found</h1>
      <p>The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/">Go Home</Link>
    </div>
  );
}
// No getStaticProps/getServerSideProps allowed in 404.tsx`}</pre>
        <div className="p-4 bg-slate-700 rounded-xl border border-slate-600">
          <div className="text-6xl mb-3">🔍</div>
          <h3 className="text-white font-bold text-xl">404 — Page Not Found</h3>
          <p className="text-slate-400 text-sm mt-1">The page you&apos;re looking for doesn&apos;t exist.</p>
          <Link href="/" className="inline-block mt-3 px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-lg text-white text-sm">Go Home</Link>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">pages/500.tsx — Server Error</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-4">{`// pages/500.tsx
export default function Custom500() {
  return (
    <div>
      <h1>500 — Server Error</h1>
      <p>Something went wrong on our end.</p>
    </div>
  );
}`}</pre>
        <div className="p-4 bg-red-900/20 rounded-xl border border-red-700">
          <div className="text-6xl mb-3">⚠️</div>
          <h3 className="text-white font-bold text-xl">500 — Server Error</h3>
          <p className="text-slate-400 text-sm mt-1">Something went wrong on our end. Please try again later.</p>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">pages/_error.tsx — All errors (advanced)</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// pages/_error.tsx — catches all unhandled errors
function Error({ statusCode }: { statusCode: number }) {
  return (
    <p>
      {statusCode
        ? \`Server error: \${statusCode}\`
        : "Client error occurred"}
    </p>
  );
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res?.statusCode ?? err?.statusCode ?? 404;
  return { statusCode };
};

export default Error;`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">App Router equivalent</h2>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-orange-900/20 border border-orange-700 rounded-lg">
            <p className="text-orange-400 font-semibold mb-1">Pages Router</p>
            <ul className="text-slate-400 space-y-1">
              <li><code>pages/404.tsx</code></li>
              <li><code>pages/500.tsx</code></li>
              <li><code>pages/_error.tsx</code></li>
            </ul>
          </div>
          <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 font-semibold mb-1">App Router</p>
            <ul className="text-slate-400 space-y-1">
              <li><code>app/not-found.tsx</code></li>
              <li><code>app/error.tsx</code></li>
              <li><code>app/global-error.tsx</code></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400"><code className="text-orange-300">404.tsx</code> is statically generated — no data fetching allowed. <code className="text-orange-300">500.tsx</code> handles server errors. Use <code className="text-orange-300">notFound()</code> in getServerSideProps to trigger the 404 page.</span>
      </div>
    </div>
  );
}
