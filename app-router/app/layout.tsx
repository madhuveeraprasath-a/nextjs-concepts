import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Next.js App Router Concepts",
  description: "10 App Router concepts with live demos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-900 text-slate-100">
        <nav className="border-b border-slate-700 px-6 py-4 flex items-center gap-4 flex-wrap">
          <Link href="/" className="text-green-400 font-bold text-lg hover:text-green-300">
            🟢 App Router
          </Link>
          <span className="text-slate-500 text-sm hidden sm:block">Next.js 13+ · app/ directory</span>
          <div className="ml-auto flex gap-3 flex-wrap text-xs">
            {[
              ["File Routing", "/01-file-routing"],
              ["Layouts", "/02-nested-layouts"],
              ["Server vs Client", "/03-server-client"],
              ["Server Actions", "/04-server-actions"],
              ["Loading/Error", "/05-loading-error"],
              ["Route Groups", "/06-route-groups"],
              ["Dynamic Routes", "/07-dynamic-routes"],
              ["Metadata", "/08-metadata"],
              ["Streaming", "/09-streaming"],
              ["Parallel Routes", "/10-parallel-routes"],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="text-slate-400 hover:text-green-400 transition">
                {label}
              </Link>
            ))}
          </div>
        </nav>
        <div className="max-w-4xl mx-auto px-4 py-8">{children}</div>
      </body>
    </html>
  );
}
