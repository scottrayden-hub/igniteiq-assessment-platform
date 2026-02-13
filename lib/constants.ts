// ═══════════════════════════════════════════
// IgniteIQ Brand Constants
// Source of truth for all brand values
// ═══════════════════════════════════════════

export const BRAND = {
  colors: {
    slate900: "#1E293B",
    red500: "#EF4444",
    white: "#FFFFFF",
    background: "#FAF9F7",
    hero: "#172033",
    slate100: "#F1F5F9",
    blue: "#3B82F6",
    muted: "#64748B",
    border: "#E2E8F0",
  },
  readiness: {
    ready: { color: "#22C55E", bg: "#DCFCE7" },
    developing: { color: "#3B82F6", bg: "#DBEAFE" },
    emerging: { color: "#F59E0B", bg: "#FEF9C3" },
    foundation: { color: "#EF4444", bg: "#FEE2E2" },
  },
} as const;

export const PILLAR_WEIGHTS = {
  people: 0.25,
  data: 0.45,
  ai: 0.30,
} as const;

export const READINESS_TIERS = [
  { min: 80, level: "AI-Ready", color: BRAND.readiness.ready.color, bg: BRAND.readiness.ready.bg, badge: "🟢" },
  { min: 60, level: "Developing", color: BRAND.readiness.developing.color, bg: BRAND.readiness.developing.bg, badge: "🔵" },
  { min: 40, level: "Emerging", color: BRAND.readiness.emerging.color, bg: BRAND.readiness.emerging.bg, badge: "🟡" },
  { min: 0, level: "Foundation Needed", color: BRAND.readiness.foundation.color, bg: BRAND.readiness.foundation.bg, badge: "🔴" },
] as const;
