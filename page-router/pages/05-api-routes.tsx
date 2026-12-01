"use client";
import Link from "next/link";
import { useState } from "react";

export default function APIRoutesPage() {
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function callAPI() {
    setLoading(true);
    const res = await fetch("/api/hello");
    const data = await res.json();
    setResult(JSON.stringify(data, null, 2));
    setLoading(false);
  }

  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔌 API Routes</h1>
        <p className="text-slate-400 mt-1">Files inside <code className="text-orange-400">pages/api/</code> become serverless API endpoints.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Basic API route</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg">{`// pages/api/hello.ts
import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === "GET") {
    res.status(200).json({ message: "Hello!" });
  } else if (req.method === "POST") {
    const { name } = req.body;
    res.status(201).json({ created: name });
  } else {
    res.status(405).end("Method Not Allowed");
  }
}`}</pre>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Live demo — call the API</h2>
        <button onClick={callAPI} disabled={loading}
          className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 disabled:opacity-60 rounded-lg text-white font-semibold text-sm flex items-center gap-2 mb-4">
          {loading && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
          Call GET /api/hello
        </button>
        {result && (
          <pre className="text-xs text-green-400 bg-slate-900 p-4 rounded-lg">{result}</pre>
        )}
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">Common patterns</h2>
        <div className="space-y-3 text-xs font-mono">
          {[
            { file: "pages/api/users.ts", desc: "GET all users, POST create user" },
            { file: "pages/api/users/[id].ts", desc: "GET/PUT/DELETE single user" },
            { file: "pages/api/auth/[...nextauth].ts", desc: "NextAuth.js catch-all" },
            { file: "pages/api/webhook.ts", desc: "Receive external webhooks" },
          ].map(({ file, desc }) => (
            <div key={file} className="flex gap-3 items-start p-2 bg-slate-700 rounded">
              <code className="text-orange-400 shrink-0">{file}</code>
              <span className="text-slate-400">— {desc}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">API Routes vs App Router Route Handlers</h2>
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-orange-900/20 border border-orange-700 rounded-lg">
            <p className="text-orange-400 font-semibold mb-1">pages/api/ (Page Router)</p>
            <pre className="text-slate-400 mt-1">{`export default function handler(req, res) {
  res.json({ hello: "world" });
}`}</pre>
          </div>
          <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 font-semibold mb-1">app/api/route.ts (App Router)</p>
            <pre className="text-slate-400 mt-1">{`export async function GET(req: Request) {
  return Response.json({ hello: "world" });
}`}</pre>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">API routes run server-side only. They&apos;re perfect for database access, third-party API calls with secrets, and webhooks. Never put API keys in client-side code.</span>
      </div>
    </div>
  );
}
