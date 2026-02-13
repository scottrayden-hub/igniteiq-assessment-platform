"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { PILLARS } from "@/lib/questions";
import { getReadinessTier } from "@/lib/scoring";

interface ScorecardData {
  overall: number;
  readinessLevel: string;
  readinessColor: string;
  readinessBadge: string;
  readinessDescription: string;
  company: string;
  pillars: Array<{
    pillarId: string;
    pillarName: string;
    percentage: number;
    readinessLevel: string;
    readinessColor: string;
    insight: string;
  }>;
}

export default function ScorecardPage() {
  const searchParams = useSearchParams();
  const assessmentId = searchParams.get("id");
  const [data, setData] = useState<ScorecardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!assessmentId) return;

    fetch(`/api/assessments?id=${assessmentId}`)
      .then((res) => res.json())
      .then((result) => {
        setData(result);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [assessmentId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-background">
        <div className="text-center">
          <Logo size="lg" />
          <p className="text-brand-muted mt-4">Calculating your scores...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-background">
        <p className="text-brand-muted">Assessment not found.</p>
      </div>
    );
  }

  const pillarIcons: Record<string, string> = { people: "👥", data: "🔧", ai: "⚡" };

  return (
    <div className="min-h-screen bg-brand-background page-enter">
      {/* ── Nav ──────────────────────────────── */}
      <nav className="border-b border-brand-border bg-white">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <Logo size="sm" href="/" />
          <span className="text-sm text-brand-muted">
            {data.company} · AI Readiness Scorecard
          </span>
        </div>
      </nav>

      <div className="max-w-[900px] mx-auto px-6 py-16 pb-24">
        {/* ── Header ──────────────────────────── */}
        <div className="text-center mb-16">
          <p className="eyebrow mb-3">AI Readiness Scorecard</p>
          <h1 className="text-h2 mb-2">
            Your AI Readiness Score<span className="text-brand-red-500">.</span>
          </h1>
          <p className="text-brand-muted">
            {data.company}'s assessment results across IgniteIQ's three pillars
          </p>
        </div>

        {/* ── Overall Score Card ───────────────── */}
        <div className="card text-center !p-12 mb-8">
          <div className="flex justify-center mb-6">
            <ScoreRing
              score={data.overall}
              size={180}
              strokeWidth={12}
              color={data.readinessColor}
            />
          </div>
          <div
            className="inline-block px-4 py-1.5 rounded-pill font-semibold text-sm mb-3"
            style={{
              backgroundColor: data.readinessColor + "18",
              color: data.readinessColor,
            }}
          >
            {data.readinessBadge} {data.readinessLevel}
          </div>
          <p className="text-brand-muted max-w-[560px] mx-auto leading-relaxed">
            {data.readinessDescription}
          </p>
        </div>

        {/* ── Pillar Scores ────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {data.pillars.map((pillar, i) => (
            <div key={pillar.pillarId} className="card text-center !p-8">
              <div className="text-2xl mb-2">
                {pillarIcons[pillar.pillarId] || "📊"}
              </div>
              <h3 className="text-[15px] font-semibold mb-1">
                {pillar.pillarName}
                <span className="text-brand-red-500">.</span>
              </h3>
              <p className="text-xs text-brand-muted mb-5">
                {PILLARS.find((p) => p.id === pillar.pillarId)?.subtitle}
              </p>
              <div className="flex justify-center">
                <ScoreRing
                  score={pillar.percentage}
                  size={120}
                  strokeWidth={8}
                  color={pillar.readinessColor}
                  delay={i * 200}
                />
              </div>
              <div
                className="inline-block px-3 py-1 rounded-pill font-semibold text-xs mt-4"
                style={{
                  backgroundColor: pillar.readinessColor + "18",
                  color: pillar.readinessColor,
                }}
              >
                {pillar.readinessLevel}
              </div>
            </div>
          ))}
        </div>

        {/* ── Key Insights ─────────────────────── */}
        <div className="card !p-9 mb-10">
          <h3 className="text-xl font-bold mb-6">
            Key Insights<span className="text-brand-red-500">.</span>
          </h3>
          <div className="flex flex-col gap-5">
            {data.pillars.map((pillar) => (
              <div key={pillar.pillarId} className="flex gap-4">
                <div className="text-xl shrink-0 w-8 text-center">
                  {pillarIcons[pillar.pillarId] || "📊"}
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold mb-1">
                    {pillar.pillarName}
                  </h4>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {pillar.insight}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── CTA ──────────────────────────────── */}
        <div className="bg-brand-hero text-white rounded-xl p-12 text-center">
          <h3 className="text-2xl font-bold mb-2">
            Ready to Go Deeper<span className="text-brand-red-500">?</span>
          </h3>
          <p className="text-white/60 max-w-[480px] mx-auto mb-7 leading-relaxed">
            Your AI Readiness Assessment is just the beginning. Our AI Audit &amp;
            Roadmap gives you the complete picture — with a concrete, actionable
            plan to transform your operations.
          </p>
          <a
            href={process.env.NEXT_PUBLIC_CALENDLY_URL || "/contact"}
            className="btn-primary !py-4 !px-10 !text-base inline-block"
          >
            Schedule Your Strategy Call
          </a>
          <p className="text-xs text-white/35 mt-3">
            30-minute call with an IgniteIQ AI strategist · No obligation
          </p>
        </div>
      </div>
    </div>
  );
}
