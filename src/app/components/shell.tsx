"use client";

import { useState, createContext, useContext } from "react";
import Link from "next/link";
import { Sparkles, HeartHandshake } from "lucide-react";

type Section = "hero" | "features" | "about";

type ShellContextValue = {
  activeSection: Section;
  setActiveSection: (value: Section) => void;
};

const ShellContext = createContext<ShellContextValue | null>(null);

export function useShellSection() {
  const ctx = useContext(ShellContext);
  if (!ctx) {
    throw new Error("useShellSection must be used within Shell");
  }
  return ctx;
}

export function Shell({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<Section>("hero");

  return (
    <ShellContext.Provider value={{ activeSection, setActiveSection }}>
      <div className="min-h-screen flex flex-col">
        <header className="border-b border-white/5 bg-black/30 backdrop-blur">
          <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between gap-4">
            <button
              onClick={() => setActiveSection("hero")}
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
            </button>

            <nav className="flex items-center gap-4 text-xs font-medium text-slate-300">
              <button
                onClick={() => setActiveSection("hero")}
                className={`transition-colors ${
                  activeSection === "hero"
                    ? "text-pink-300"
                    : "hover:text-pink-300"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setActiveSection("features")}
                className={`transition-colors ${
                  activeSection === "features"
                    ? "text-pink-300"
                    : "hover:text-pink-300"
                }`}
              >
                Features
              </button>
              <button
                onClick={() => setActiveSection("about")}
                className={`transition-colors ${
                  activeSection === "about"
                    ? "text-pink-300"
                    : "hover:text-pink-300"
                }`}
              >
                About
              </button>
              <Link
                href="/terms"
                className="hover:text-pink-300 transition-colors"
              >
                Terms
              </Link>
              <Link
                href="/privacy"
                className="hover:text-pink-300 transition-colors"
              >
                Privacy
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <div className="mx-auto max-w-5xl px-4 py-10">{children}</div>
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
    </ShellContext.Provider>
  );
}