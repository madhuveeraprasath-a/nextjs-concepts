"use client";
import { useState } from "react";

// Simulated server action (client-side simulation for demo)
async function submitFeedback(name: string, message: string) {
  await new Promise(r => setTimeout(r, 1000));
  return { success: true, id: Math.random().toString(36).slice(2, 8) };
}

export default function ServerActionForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [result, setResult] = useState<{ id: string } | null>(null);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    const res = await submitFeedback(name, message);
    setResult(res);
    setStatus("success");
  }

  return (
    <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
      <h2 className="font-semibold text-white mb-4">Live Demo — Feedback Form</h2>
      {status === "success" ? (
        <div className="p-4 bg-green-900/30 border border-green-700 rounded-lg">
          <p className="text-green-400 font-semibold">✅ Submitted successfully!</p>
          <p className="text-slate-400 text-sm mt-1">Reference ID: <code className="text-green-300">{result?.id}</code></p>
          <button onClick={() => { setStatus("idle"); setName(""); setMessage(""); setResult(null); }}
            className="mt-3 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm">
            Submit another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-slate-400 text-xs mb-1 font-semibold uppercase tracking-wider">Name</label>
            <input value={name} onChange={e => setName(e.target.value)} required placeholder="Your name"
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-green-500" />
          </div>
          <div>
            <label className="block text-slate-400 text-xs mb-1 font-semibold uppercase tracking-wider">Message</label>
            <textarea value={message} onChange={e => setMessage(e.target.value)} required placeholder="Your feedback" rows={3}
              className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-green-500 resize-none" />
          </div>
          <button type="submit" disabled={status === "loading"}
            className="w-full py-2.5 bg-green-600 hover:bg-green-700 disabled:opacity-60 rounded-lg text-white font-semibold flex items-center justify-center gap-2">
            {status === "loading" && <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />}
            {status === "loading" ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      )}
    </div>
  );
}
