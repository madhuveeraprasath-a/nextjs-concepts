import Link from "next/link";
import { GetServerSideProps } from "next";

type User = { id: number; name: string; email: string; phone: string };

export default function GetServerSidePropsPage({ user, requestTime }: { user: User; requestTime: string }) {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🖥️ getServerSideProps</h1>
        <p className="text-slate-400 mt-1">Fetch data on <strong>every request</strong>. Page is server-rendered fresh on each visit.</p>
      </div>

      <div className="p-4 bg-slate-800 rounded-xl border border-blue-700 border-l-4">
        <p className="text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">Per-request data</p>
        <p className="text-slate-400 text-sm">This page was rendered at: <code className="text-blue-300">{requestTime}</code></p>
        <p className="text-slate-500 text-xs mt-1">Refresh the page — this timestamp updates on every request</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Code</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// pages/profile.tsx
export async function getServerSideProps(context) {
  const { params, req, res, query } = context;

  // Access cookies, headers, session
  const token = req.cookies.token;

  const user = await fetchUser(token);

  if (!user) {
    return { redirect: { destination: '/login', permanent: false } };
  }

  return {
    props: { user },   // No revalidate — always fresh
  };
}

export default function Profile({ user }) {
  return <div>{user.name}</div>;
}`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">User fetched per-request</h2>
        <div className="p-4 bg-slate-700 rounded-lg space-y-2 text-sm">
          <p><span className="text-slate-400">Name:</span> <span className="text-white">{user.name}</span></p>
          <p><span className="text-slate-400">Email:</span> <span className="text-white">{user.email}</span></p>
          <p><span className="text-slate-400">Phone:</span> <span className="text-white">{user.phone}</span></p>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">getStaticProps vs getServerSideProps</h2>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-orange-900/20 border border-orange-700 rounded-lg">
            <p className="text-orange-400 font-semibold mb-2">getStaticProps (SSG)</p>
            <ul className="text-slate-400 space-y-1">
              <li>• Runs at build time</li>
              <li>• Cached as static HTML</li>
              <li>• Fastest — served from CDN</li>
              <li>• No access to request</li>
            </ul>
          </div>
          <div className="p-3 bg-blue-900/20 border border-blue-700 rounded-lg">
            <p className="text-blue-400 font-semibold mb-2">getServerSideProps (SSR)</p>
            <ul className="text-slate-400 space-y-1">
              <li>• Runs on every request</li>
              <li>• Always fresh data</li>
              <li>• Slower — no CDN cache</li>
              <li>• Access to cookies, headers</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">Use <code className="text-orange-300">getServerSideProps</code> only when you need fresh data per request (auth, personalization). Otherwise prefer <code className="text-orange-300">getStaticProps</code> + ISR for better performance.</span>
      </div>
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async () => {
  const user = await fetch("https://jsonplaceholder.typicode.com/users/1").then(r => r.json());
  return {
    props: { user, requestTime: new Date().toISOString() },
  };
};
