import Link from "next/link";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#05070B]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 text-sm font-semibold tracking-[0.26em] text-white"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.9)]" />
          <span className="font-display">KSHANIKA</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-xs font-medium tracking-[0.14em] text-slate-400 uppercase md:flex"
        >
          <a href="#reveal" className="transition-colors hover:text-white">
            Instrument
          </a>
          <a href="#features" className="transition-colors hover:text-white">
            Capabilities
          </a>
          <a href="#how-it-works" className="transition-colors hover:text-white">
            Protocol
          </a>
          <a href="#inside" className="transition-colors hover:text-white">
            Engineering
          </a>
        </nav>

        <a
          href="#waitlist"
          className="rounded-full border border-sky-400/40 bg-sky-500/10 px-4 py-2 text-xs font-medium tracking-[0.14em] text-sky-200 uppercase transition-all hover:border-sky-300 hover:bg-sky-500/20 hover:text-white"
        >
          Reserve Access
        </a>
      </div>
    </header>
  );
}
