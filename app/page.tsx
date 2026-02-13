import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { PILLARS } from "@/lib/questions";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-hero text-white flex flex-col">
      {/* ── Navigation ──────────────────────── */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 max-w-7xl w-full mx-auto">
        <Logo size="md" href="/" />
        <div className="flex gap-3">
          <Link href="/login" className="btn-outline !text-white !border-white/30 !py-2.5 !px-6 !text-sm">
            Log In
          </Link>
          <Link href="/signup" className="btn-primary !py-2.5 !px-6 !text-sm">
            Start Free Assessment
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────── */}
      <div className="flex-1 flex flex-col justify-center items-center text-center px-6 max-w-[900px] mx-auto">
        <p className="eyebrow mb-6">AI Readiness Assessment</p>
        <h1 className="text-h1 mb-6">
          How <span className="text-brand-red-500">AI-Ready</span> Is
          <br />
          Your Business?
        </h1>
        <p className="text-lg leading-relaxed text-white/60 max-w-[600px] mb-10">
          Take our free AI Readiness Assessment and get a personalized scorecard
          across the three pillars that matter most: People &amp; Culture, Data
          &amp; Systems, and AI Intelligence.
        </p>
        <Link href="/signup" className="btn-primary !py-4 !px-12 !text-[17px]">
          Start Your Free Assessment
        </Link>
        <p className="text-sm text-white/40 mt-4">
          Takes about 10 minutes · No credit card required
        </p>
      </div>

      {/* ── Pillar Preview Cards ────────────── */}
      <div className="px-6 md:px-12 pb-20 max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-white/5 border border-white/10 rounded-lg p-7"
            >
              <div className="text-3xl mb-3">{pillar.icon}</div>
              <h3 className="text-lg font-semibold mb-1">
                {pillar.name}
                <span className="text-brand-red-500">.</span>
              </h3>
              <p className="text-sm text-white/50 font-medium">
                {pillar.subtitle}
              </p>
              <p className="text-sm text-white/60 leading-relaxed mt-3">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
