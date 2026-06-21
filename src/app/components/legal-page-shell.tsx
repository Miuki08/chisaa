import Link from "next/link";
import { Sparkles, HeartHandshake } from "lucide-react";

interface LegalPageShellProps {
  eyebrow: string;
  title: string;
  description: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export function LegalPageShell({
  eyebrow,
  title,
  description,
  lastUpdated,
  children,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-transparent">
      <header className="border-b border-white/5 bg-black/30 backdrop-blur">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 group"
          >
            <div className="relative h-9 w-9 rounded-full bg-slate-900 overflow-hidden ring-1 ring-white/10 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-pink-300 group-hover:scale-110 transition-transform" />
            </div>
            <div className="leading-tight text-left">
              <p className="text-sm font-semibold tracking-tight">Chisaa</p>
              <p className="text-[11px] text-slate-400">
                A girlfriend-vibe Discord companion
              </p>
            </div>
          </Link>

          <nav className="flex items-center gap-4 text-xs font-medium text-slate-300">
            <Link
              href="/"
              className="hover:text-pink-300 transition-colors"
            >
              Home
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-5xl px-4 py-10 space-y-8">
          <header className="space-y-4">
            <p className="text-xs uppercase tracking-[0.18em] text-pink-400/80">
              {eyebrow}
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
              {title}
            </h1>
            <p className="max-w-2xl text-sm md:text-base text-slate-300">
              {description}
            </p>
            <p className="text-xs text-slate-500">
              Last updated: {lastUpdated}
            </p>
          </header>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 md:p-7 shadow-[0_18px_60px_rgba(0,0,0,0.55)]">
            <article className="prose prose-invert prose-slate max-w-none prose-headings:scroll-mt-24 prose-headings:font-semibold prose-headings:tracking-tight prose-p:text-sm md:prose-p:text-base prose-li:marker:text-slate-400 prose-a:text-pink-300 hover:prose-a:text-pink-200">
              {children}
            </article>
          </div>
        </div>
      </main>

      <footer className="border-t border-white/5 bg-black/40">
        <div className="mx-auto max-w-5xl px-4 py-4 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} ZenithByte Group · Chisaa Bot
          </p>
          <p className="flex items-center gap-1 text-[11px] text-slate-500">
            <HeartHandshake className="h-3 w-3 text-pink-300" />
            <span>Powered by ZenithByte, supported by ModuLoad.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}