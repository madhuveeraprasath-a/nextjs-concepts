"use client";
import { useState } from "react";

export default function ClientCounter() {
  const [count, setCount] = useState(0);
  return (
    <div className="p-6 bg-slate-800 rounded-xl border border-orange-700 border-l-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="px-2 py-0.5 bg-orange-900 text-orange-400 text-xs rounded-full font-bold">CLIENT</span>
        <h2 className="font-semibold text-white">This component runs in the browser</h2>
      </div>
      <div className="text-sm text-slate-400 space-y-1 mb-4">
        <p>✅ Can use hooks (useState, useEffect)</p>
        <p>✅ Can handle events (onClick, onChange)</p>
        <p>✅ Can access browser APIs</p>
        <p>⚠️ Adds JavaScript to the bundle</p>
      </div>
      <div className="flex items-center gap-4">
        <button onClick={() => setCount(c => c - 1)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-bold">−</button>
        <span className="text-3xl font-bold text-orange-400 w-12 text-center">{count}</span>
        <button onClick={() => setCount(c => c + 1)} className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white font-bold">+</button>
      </div>
    </div>
  );
}
