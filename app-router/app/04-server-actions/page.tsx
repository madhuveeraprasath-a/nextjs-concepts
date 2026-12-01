import Link from "next/link";
import ServerActionForm from "./ServerActionForm";

export default function ServerActionsPage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-green-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🔁 Server Actions</h1>
        <p className="text-slate-400 mt-1">Run server-side code directly from components — no separate API route needed.</p>
      </div>

      <ServerActionForm />

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">How Server Actions work</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg overflow-x-auto">{`// app/actions.ts
"use server";  // ← marks this as server-only

export async function createPost(formData: FormData) {
  const title = formData.get("title") as string;

  // Can directly access DB, send emails, etc.
  await db.post.create({ data: { title } });

  // Revalidate the page cache
  revalidatePath("/posts");
}

// app/page.tsx (Server Component)
import { createPost } from "./actions";

export default function Page() {
  return (
    <form action={createPost}>
      <input name="title" />
      <button type="submit">Create</button>
    </form>
  );
}`}</pre>
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="p-4 bg-green-900/20 border border-green-700 rounded-xl">
          <p className="text-green-400 font-semibold mb-2">✓ Server Actions can</p>
          <ul className="text-slate-400 text-xs space-y-1">
            <li>• Access databases directly</li>
            <li>• Read environment secrets</li>
            <li>• Revalidate cache</li>
            <li>• Redirect after submit</li>
            <li>• Work without JavaScript (progressive)</li>
          </ul>
        </div>
        <div className="p-4 bg-blue-900/20 border border-blue-700 rounded-xl">
          <p className="text-blue-400 font-semibold mb-2">vs API Routes</p>
          <ul className="text-slate-400 text-xs space-y-1">
            <li>• No manual fetch() needed</li>
            <li>• Type-safe end-to-end</li>
            <li>• Co-located with component</li>
            <li>• Still use API routes for public APIs</li>
          </ul>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-green-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400">Server Actions use <code className="text-green-300">&quot;use server&quot;</code> directive. They are POST requests under the hood — Next.js handles all the wiring automatically.</span>
      </div>
    </div>
  );
}
