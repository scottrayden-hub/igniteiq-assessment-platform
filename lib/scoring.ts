// ═══════════════════════════════════════════
// IgniteIQ Scoring Engine
// Weighted pillar model with contextual insights
// ═══════════════════════════════════════════

import { PILLAR_WEIGHTS, READINESS_TIERS } from "./constants";
import { PILLARS, type Pillar } from "./questions";

export interface PillarScore {
  pillarId: string;
  pillarName: string;
  score: number;
  maxPossible: number;
  percentage: number;
  readinessLevel: string;
  readinessColor: string;
  insight: string;
}

export interface AssessmentResult {
  overall: number;
  readinessLevel: string;
  readinessColor: string;
  readinessBadge: string;
  readinessDescription: string;
  pillars: PillarScore[];
}

// ── Calculate scores from answers ──────────
export function calculateAssessmentScores(
  answers: Record<string, number>
): AssessmentResult {
  const pillarResults: PillarScore[] = PILLARS.map((pillar) => {
    const pillarAnswers = pillar.questions
      .map((q) => answers[q.id])
      .filter((v): v is number => v !== undefined && v !== null);

    const sum = pillarAnswers.reduce((a, b) => a + b, 0);
    const maxPossible = pillar.questions.length * 5;
    const percentage =
      pillarAnswers.length > 0 ? Math.round((sum / maxPossible) * 100) : 0;
    const tier = getReadinessTier(percentage);

    return {
      pillarId: pillar.id,
      pillarName: pillar.name,
      score: sum,
      maxPossible,
      percentage,
      readinessLevel: tier.level,
      readinessColor: tier.color,
      insight: getPillarInsight(pillar.id, percentage),
    };
  });

  // Weighted overall score
  const overall = Math.round(
    pillarResults.reduce((sum, p) => {
      const weight =
        PILLAR_WEIGHTS[p.pillarId as keyof typeof PILLAR_WEIGHTS] || 0.33;
      return sum + p.percentage * weight;
    }, 0)
  );

  const overallTier = getReadinessTier(overall);

  return {
    overall,
    readinessLevel: overallTier.level,
    readinessColor: overallTier.color,
    readinessBadge: overallTier.badge,
    readinessDescription: getOverallDescription(overall),
    pillars: pillarResults,
  };
}

// ── Get readiness tier for a score ─────────
export function getReadinessTier(score: number) {
  for (const tier of READINESS_TIERS) {
    if (score >= tier.min) return tier;
  }
  return READINESS_TIERS[READINESS_TIERS.length - 1];
}

// ── Overall description based on score ─────
function getOverallDescription(score: number): string {
  if (score >= 80) {
    return "Your organization has a strong foundation for AI transformation. You're positioned to move fast and see significant returns from AI investment.";
  }
  if (score >= 60) {
    return "You have solid building blocks in place. Targeted improvements to your data infrastructure and AI strategy will unlock significant potential.";
  }
  if (score >= 40) {
    return "There's real opportunity here. A structured approach to building your AI foundation will drive major improvements across your operations.";
  }
  return "You're at the starting line — and that's okay. The companies that invest in their foundation now will dominate the next decade. Let's build yours.";
}

// ── Pillar-specific insights ───────────────
function getPillarInsight(pillarId: string, score: number): string {
  const insights: Record<string, Record<string, string>> = {
    people: {
      high: "Your culture is a competitive advantage. Your team is ready to embrace AI and drive transformation from within. Focus on empowering team members to identify AI opportunities and own the process.",
      mid: "Your people are open to change but need structure. A formal AI adoption program — including training, clear roles, and quick wins — will accelerate readiness and build momentum.",
      low: "Your team needs a clear AI vision and change management strategy before introducing new tools. Start with leadership alignment and build an AI communication plan that gets everyone on the same page.",
    },
    data: {
      high: "Your data foundation is strong. You're ready for advanced analytics, predictive modeling, and automated data pipelines. The infrastructure is here — now it's time to build intelligence on top of it.",
      mid: "You have building blocks in place but critical gaps remain. Prioritize connecting your core systems, cleaning customer data, and establishing centralized reporting before layering on AI.",
      low: "Your data infrastructure needs significant work before AI can deliver real value. The first step is system integration, data cleanup, and establishing a single source of truth. This is the foundation everything else is built on.",
    },
    ai: {
      high: "You're ahead of the curve. Focus on agentic AI, predictive analytics, and systems that learn continuously from your operations. Your competitive moat is compounding.",
      mid: "You've started the AI journey. Now it's time to move from generic tools to purpose-built intelligence — trained on your specific business data and tuned to your operations.",
      low: "AI is an untapped opportunity for your business. Start with high-impact, low-complexity automations and build toward more sophisticated intelligence over time. The ROI compounds fast.",
    },
  };

  const tier = score >= 70 ? "high" : score >= 40 ? "mid" : "low";
  return insights[pillarId]?.[tier] || "";
}
