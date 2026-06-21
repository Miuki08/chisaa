"use client";

import Link from "next/link";
import { Shell, useShellSection } from "../app/components/shell";
import {
  Heart,
  MessageCircle,
  Sparkles,
  Shield,
  SmilePlus,
  Music2,
} from "lucide-react";

export default function HomePage() {
  return (
    <Shell>
      <HomeContent />
    </Shell>
  );
}

function HomeContent() {
  const { activeSection, setActiveSection } = useShellSection();

  return (
    <>
      {activeSection === "hero" && (
        <HeroSection onViewFeatures={() => setActiveSection("features")} />
      )}
      {activeSection === "features" && <FeaturesSection />}
      {activeSection === "about" && <AboutSection />}
    </>
  );
}

function HeroSection({ onViewFeatures }: { onViewFeatures: () => void }) {
  return (
    <section className="min-h-[calc(100vh-8rem)] grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] items-center">
      <div className="space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-3 py-1 text-[11px] font-medium text-pink-200">
          <Sparkles className="h-3 w-3" />
          <span>Chisaa is here to keep you company</span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight">
            Your friendly, cozy
            <span className="text-pink-300"> Discord companion.</span>
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-xl">
            Hello everyone, I&apos;m Chisaa, a bot created by ZenithByte Group.
            With my presence, I hope you all feel happy and entertained. Love
            all.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="https://discord.com/oauth2/authorize?client_id=1447962432873168978"
            className="inline-flex items-center justify-center rounded-lg bg-pink-500 px-4 py-2.5 text-sm font-semibold text-black shadow-lg shadow-pink-500/40 hover:bg-pink-400 transition-colors"
          >
            Invite Chisaa
          </Link>
          <button
            onClick={onViewFeatures}
            className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-slate-100 hover:bg-white/10 transition-colors"
          >
            View features
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-[11px] text-slate-400">
          <p>Friend · Funny · Love · Girlfriend-vibe</p>
        </div>
      </div>

      <div className="relative">
        <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-pink-500/40 via-purple-500/20 to-sky-500/20 blur-2xl opacity-60" />
        <div className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-slate-900/60 to-black/80 p-5 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-2xl bg-slate-800 overflow-hidden ring-2 ring-pink-400/60 flex items-center justify-center">
              <Heart className="h-7 w-7 text-pink-300" />
            </div>
            <div>
              <p className="text-sm font-semibold tracking-tight">Chisaa</p>
              <p className="text-xs text-slate-400">
                The bot that makes your server feel a little warmer.
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 text-xs text-slate-300">
            <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 text-pink-300" />
                <span>Caring replies & comfy chat</span>
              </div>
              <span className="text-[10px] text-slate-400">/chisaa talk</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
              <div className="flex items-center gap-2">
                <SmilePlus className="h-4 w-4 text-emerald-300" />
                <span>Daily affection & mood boosters</span>
              </div>
              <span className="text-[10px] text-slate-400">/daily love</span>
            </div>
            <div className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2">
              <div className="flex items-center gap-2">
                <Music2 className="h-4 w-4 text-sky-300" />
                <span>Chill vibes with music & status</span>
              </div>
              <span className="text-[10px] text-slate-400">/chill</span>
            </div>
          </div>

          <p className="mt-4 text-[11px] text-slate-500">
            Safe by design · follows Discord policies · easy to configure.
          </p>
        </div>
      </div>
    </section>
  );
}

function FeaturesSection() {
  return (
    <section className="min-h-[calc(100vh-8rem)] flex flex-col justify-center space-y-6">
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-pink-400/80">
          Features
        </p>
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Made to keep your server warm, safe, and fun.
        </h2>
        <p className="text-sm text-slate-300 max-w-2xl">
          From soft interactions to server utilities, Chisaa blends cozy vibes with
          practical tools so your community always feels a little more cared for.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <FeatureCard
          icon={<Heart className="h-5 w-5 text-pink-300" />}
          title="Soft & caring interactions"
          description="Cute, affectionate responses that make your members feel seen and appreciated."
        />
        <FeatureCard
          icon={<SmilePlus className="h-5 w-5 text-emerald-300" />}
          title="Daily comfort"
          description="Daily check-ins, affirmations, or reminders to take care and stay hydrated."
        />
        <FeatureCard
          icon={<MessageCircle className="h-5 w-5 text-sky-300" />}
          title="Fun commands"
          description="Games, prompts, and playful chats tailored to relationship / comfy vibes."
        />
        <FeatureCard
          icon={<Shield className="h-5 w-5 text-purple-300" />}
          title="Safe by default"
          description="Respects Discord rules, with controls for NSFW and moderation-friendly behavior."
        />
        <FeatureCard
          icon={<Sparkles className="h-5 w-5 text-yellow-200" />}
          title="Customizable presence"
          description="Status, nick, and behavior that can adapt to the mood and style of your server."
        />
        <FeatureCard
          icon={<Music2 className="h-5 w-5 text-indigo-300" />}
          title="Atmosphere"
          description="Designed to match anime & cozy aesthetics with a modern dark UI."
        />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="min-h-[calc(100vh-8rem)] grid gap-8 md:grid-cols-2 items-center">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-pink-400/80">
          About Chisaa
        </p>
        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Built with love by ZenithByte Group.
        </h2>
        <p className="text-sm text-slate-300">
          Chisaa is created by ZenithByte Group and supported by ModuLoad,
          designed for servers that want a girlfriend-like companion bot that
          stays within Discord&apos;s rules.
        </p>
        <p className="text-sm text-slate-400">
          We care about your privacy and safety. You can review exactly how we
          handle data and what we store on our dedicated legal pages.
        </p>

        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/privacy"
            className="inline-flex items-center rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium hover:bg-white/10 transition-colors"
          >
            View Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="inline-flex items-center rounded-lg border border-white/10 bg-transparent px-3 py-2 text-xs font-medium hover:bg-white/10 transition-colors"
          >
            View Terms of Service
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-pink-500/10 via-purple-500/10 to-slate-900/80 p-4 text-xs text-slate-300 space-y-2">
        <p className="font-medium text-slate-100">
          Transparency for Discord verification
        </p>
        <p>
          This website provides clear Terms of Service and a Privacy Policy so
          Discord and your community can understand how Chisaa works, what data
          is used, and how we keep things safe.
        </p>
        <p className="text-slate-400">
          These pages are designed for easy review during Discord&apos;s
          application verification process, while still feeling cozy and on-brand
          with Chisaa&apos;s personality.
        </p>
      </div>
    </section>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4 flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/60">
          {icon}
        </div>
        <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
      </div>
      <p className="text-xs text-slate-300">{description}</p>
    </div>
  );
}