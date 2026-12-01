// This is a SERVER component (no "use client")
import Link from "next/link";
import ClientCounter from "./ClientCounter";

export default function ServerClientPage() {
  const serverTime = "2026-12-01T00:00:00.000Z (build time)";

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">⚡ Server vs Client Components</h1>
        <p className="text-slate-400 mt-1">App Router components are Server Components by default. Add <code className="text-green-400">&quot;use client&quot;</code> only when needed.</p>
      </div>

      {/* This whole section renders on the SERVER */}
      <div className="p-6 bg-slate-800 rounded-xl border border-green-700 border-l-4">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-0.5 bg-green-900 text-green-400 text-xs rounded-full font-bold">SERVER</span>
          <h2 className="font-semibold text-white">This component runs on the server</h2>
        </div>
        <div className="text-sm text-slate-400 space-y-1">
          <p>✅ Can be <code className="text-green-400">async</code> — directly fetch data</p>
          <p>✅ Access backend resources (DB, filesystem, secrets)</p>
          <p>✅ Zero JavaScript sent to browser</p>
          <p>✅ Automatic code splitting</p>
        </div>
        <div className="mt-3 p-3 bg-slate-900 rounded-lg font-mono text-xs">
          <span className="text-slate-500">// Server fetched at:</span>
          <span className="text-green-400 ml-2">{serverTime}</span>
        </div>
      </div>

      {/* Client component embedded inside server component */}
      <ClientCounter />

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">When to use each</h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-green-400 font-semibold mb-2">🟢 Server Component</p>
            <ul className="text-slate-400 space-y-1 text-xs">
              <li>• Fetch data from DB / API</li>
              <li>• Access env secrets</li>
              <li>• Large dependencies (no bundle)</li>
              <li>• Static content / layouts</li>
            </ul>
          </div>
          <div>
            <p className="text-orange-400 font-semibold mb-2">🟠 Client Component</p>
            <ul className="text-slate-400 space-y-1 text-xs">
              <li>• useState, useEffect, hooks</li>
              <li>• Event listeners (onClick)</li>
              <li>• Browser APIs (localStorage)</li>
              <li>• Interactive UI elements</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Code comparison</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-green-400 text-xs font-semibold mb-2">Server Component</p>
            <pre className="text-xs text-slate-300 bg-slate-900 p-3 rounded-lg">{`// No directive needed
async function Page() {
  const data = await fetch(
    'https://api.example.com/data'
  );
  return <div>{data}</div>;
}`}</pre>
          </div>
          <div>
            <p className="text-orange-400 text-xs font-semibold mb-2">Client Component</p>
            <pre className="text-xs text-slate-300 bg-slate-900 p-3 rounded-lg">{`"use client"; // Required

import { useState } from 'react';

function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={...}>{n}</button>;
}`}</pre>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">You can nest Client Components inside Server Components, but NOT Server Components inside Client Components (without passing as props/children).</span>
      </div>
    </div>
  );
}
