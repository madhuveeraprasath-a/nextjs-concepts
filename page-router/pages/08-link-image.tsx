import Link from "next/link";
import Image from "next/image";

export default function LinkImagePage() {
  return (
    <div className="space-y-8">
      <div>
        <Link href="/" className="text-orange-400 text-sm hover:underline">← Back</Link>
        <h1 className="text-3xl font-bold text-white mt-2">🖼️ next/link & next/image</h1>
        <p className="text-slate-400 mt-1">Optimized navigation and image components built into Next.js.</p>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">next/link — prefetch on hover</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-4">{`import Link from 'next/link';

// Basic link
<Link href="/about">About</Link>

// With options
<Link
  href="/blog/[id]"
  as="/blog/42"
  prefetch={false}      // disable prefetch
  replace              // replace history
  scroll={false}       // don't scroll to top
>
  Blog Post
</Link>

// Programmatic
<Link href={{ pathname: '/blog', query: { tag: 'react' } }}>
  React posts
</Link>`}</pre>
        <div className="flex flex-wrap gap-3">
          <Link href="/" className="px-4 py-2 bg-orange-700 hover:bg-orange-600 rounded-lg text-white text-sm font-semibold">
            Go Home (Link)
          </Link>
          <Link href="/07-use-router" className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-slate-300 text-sm">
            useRouter page →
          </Link>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-4">next/image — automatic optimization</h2>
        <pre className="text-xs text-slate-300 bg-slate-900 p-4 rounded-lg mb-4">{`import Image from 'next/image';

// Always requires width + height OR fill
<Image
  src="/hero.jpg"
  alt="Hero image"
  width={800}
  height={400}
  priority          // preload LCP image
  placeholder="blur"
  blurDataURL="..."
/>

// Fill parent container
<div className="relative h-64">
  <Image src="/photo.jpg" alt="Photo" fill
    className="object-cover" />
</div>`}</pre>
        <div className="relative h-48 rounded-xl overflow-hidden border border-slate-600">
          <Image
            src="https://picsum.photos/800/400"
            alt="Demo image from next/image"
            fill
            className="object-cover"
          />
          <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/60 rounded text-xs text-white">
            next/image with fill prop
          </div>
        </div>
      </div>

      <div className="p-6 bg-slate-800 rounded-xl border border-slate-700">
        <h2 className="font-semibold text-white mb-3">Why next/image over img?</h2>
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-green-900/20 border border-green-700 rounded-lg">
            <p className="text-green-400 font-semibold mb-1">next/image</p>
            <ul className="text-slate-400 space-y-1">
              <li>✅ Auto WebP/AVIF conversion</li>
              <li>✅ Lazy loading by default</li>
              <li>✅ Prevents layout shift (CLS)</li>
              <li>✅ Responsive sizes</li>
              <li>✅ CDN optimization</li>
            </ul>
          </div>
          <div className="p-3 bg-red-900/20 border border-red-700 rounded-lg">
            <p className="text-red-400 font-semibold mb-1">{"<img>"} tag</p>
            <ul className="text-slate-400 space-y-1">
              <li>❌ No format optimization</li>
              <li>❌ Manual lazy loading</li>
              <li>❌ Layout shifts possible</li>
              <li>❌ No automatic sizing</li>
              <li>❌ Full image always downloaded</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-slate-900 rounded-xl border border-slate-700 text-sm">
        <span className="text-orange-400 font-semibold">Key point:</span>{" "}
        <span className="text-slate-400"><code className="text-orange-300">next/link</code> prefetches pages in the viewport for instant navigation. <code className="text-orange-300">next/image</code> serves the optimal format, size, and loads lazily — massive Core Web Vitals improvement.</span>
      </div>
    </div>
  );
}
