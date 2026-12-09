import Link from "next/link";

/**
 * Custom App Router 404 Not Found boundary rendered inside RootLayout.
 */
export default function NotFound() {
  return (
    <main className="min-h-[75vh] bg-[#bfe5ff] text-black pt-40 pb-24 px-6 border-b border-black flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white border border-black rounded-[32px] p-8 md:p-12 text-center shadow-[6px_6px_0px_#000000] space-y-6">
        <span className="inline-block px-4 py-1.5 rounded-full bg-[#ffd731] border border-black text-xs font-bold uppercase tracking-[0.06em]">
          404 • Page Not Found
        </span>

        <h1 className="font-lateral text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-tight leading-none text-black">
          Looks Like You Drifted Off the Reef
        </h1>

        <p className="text-neutral-700 text-base md:text-lg font-medium leading-relaxed">
          The page or scuba diving guide you requested could not be found. It may have moved or been updated. Explore our current packages and guides below.
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-black text-white font-bold text-sm border border-black shadow-[3px_3px_0px_#000000] hover:bg-neutral-800 transition-colors"
          >
            Back to Homepage
          </Link>
          <Link
            href="/netrani-scuba-diving"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#55db9c] text-black font-bold text-sm border border-black shadow-[3px_3px_0px_#000000] hover:bg-[#46c98c] transition-colors"
          >
            Netrani Scuba Packages
          </Link>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#dceeff] text-black font-bold text-sm border border-black shadow-[3px_3px_0px_#000000] hover:bg-[#bfe5ff] transition-colors"
          >
            Read Dive Guides
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-black font-bold text-sm border border-black shadow-[3px_3px_0px_#000000] hover:bg-[#ffd731] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
