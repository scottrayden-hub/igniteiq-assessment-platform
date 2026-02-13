"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import { PILLARS } from "@/lib/questions";
import { getReadinessTier } from "@/lib/scoring";

interface AssessmentRow {
  id: string;
  company: string;
  contact: string;
  email: string;
  revenue: string;
  date: string;
  status: string;
  scores: {
    overall: number;
    people: number;
    data: number;
    ai: number;
  } | null;
}

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [assessments, setAssessments] = useState<AssessmentRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
      return;
    }

    // Fetch all assessments for admin
    fetch("/api/admin")
      .then((res) => res.json())
      .then((data) => {
        setAssessments(data.assessments || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [status, router]);

  const completed = assessments.filter((a) => a.status === "COMPLETED");
  const avgOverall = completed.length
    ? Math.round(
        completed.reduce((s, a) => s + (a.scores?.overall || 0), 0) /
          completed.length
      )
    : 0;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-slate-100">
        <p className="text-brand-muted">Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-slate-100 page-enter">
      {/* ── Nav ──────────────────────────────── */}
      <nav className="border-b border-brand-border bg-white">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-[1400px] mx-auto">
          <div className="flex items-center gap-4">
            <Logo size="sm" href="/" />
            <span className="text-sm text-brand-muted border-l border-brand-border pl-4">
              Internal Dashboard
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-brand-muted">
              {(session?.user as any)?.name || "Admin"}
            </span>
            <button
              onClick={() => router.push("/")}
              className="btn-outline !py-2 !px-4 !text-sm"
            >
              Log Out
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-10">
        <h1 className="text-3xl font-bold mb-2">
          Assessment Dashboard<span className="text-brand-red-500">.</span>
        </h1>
        <p className="text-brand-muted mb-8">
          Track and manage all AI Readiness Assessments
        </p>

        {/* ── Stats Grid ────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
          {[
            { label: "Total Assessments", value: assessments.length, accent: false },
            { label: "Completed", value: completed.length, accent: false },
            { label: "In Progress", value: assessments.filter((a) => a.status === "IN_PROGRESS").length, accent: false },
            { label: "Avg. Score", value: avgOverall, accent: true },
          ].map((stat, i) => (
            <div key={i} className="card !p-6">
              <p className="text-xs font-medium text-brand-muted uppercase tracking-wider mb-2">
                {stat.label}
              </p>
              <p className={`text-3xl font-bold ${stat.accent ? "text-brand-red-500" : ""}`}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* ── Assessment Table ───────────────────── */}
        <div className="card !p-0 overflow-hidden mb-8">
          <div className="px-6 py-5 border-b border-brand-border">
            <h3 className="text-base font-semibold">All Assessments</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  {["Company", "Contact", "Date", "Status", "Overall", "People", "Data", "AI"].map(
                    (h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 font-semibold text-brand-muted text-xs uppercase tracking-wider border-b border-brand-border"
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {assessments.map((a) => {
                  const tier = a.scores
                    ? getReadinessTier(a.scores.overall)
                    : null;
                  return (
                    <tr key={a.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                      <td className="px-4 py-3.5 font-semibold">{a.company}</td>
                      <td className="px-4 py-3.5 text-brand-muted">
                        <div>{a.contact}</div>
                        <div className="text-xs text-slate-400">{a.email}</div>
                      </td>
                      <td className="px-4 py-3.5 text-brand-muted">{a.date}</td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-pill text-xs font-semibold ${
                            a.status === "COMPLETED"
                              ? "bg-green-100 text-green-600"
                              : "bg-yellow-100 text-yellow-600"
                          }`}
                        >
                          {a.status === "COMPLETED" ? "Completed" : "In Progress"}
                        </span>
                      </td>
                      {a.scores ? (
                        <>
                          <td className="px-4 py-3.5">
                            <span
                              className="font-bold"
                              style={{ color: tier?.color }}
                            >
                              {a.scores.overall}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-brand-muted">
                            {a.scores.people}
                          </td>
                          <td className="px-4 py-3.5 text-brand-muted">
                            {a.scores.data}
                          </td>
                          <td className="px-4 py-3.5 text-brand-muted">
                            {a.scores.ai}
                          </td>
                        </>
                      ) : (
                        <td
                          colSpan={4}
                          className="px-4 py-3.5 text-slate-400 italic"
                        >
                          Awaiting completion
                        </td>
                      )}
                    </tr>
                  );
                })}
                {assessments.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-4 py-8 text-center text-brand-muted">
                      No assessments yet. They'll appear here as prospects complete them.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Analytics Row ─────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Score Distribution */}
          <div className="card !p-7">
            <h3 className="text-base font-semibold mb-5">
              Score Distribution<span className="text-brand-red-500">.</span>
            </h3>
            <div className="flex flex-col gap-3">
              {[
                { label: "AI-Ready (80+)", color: "#22C55E", count: completed.filter((a) => (a.scores?.overall || 0) >= 80).length },
                { label: "Developing (60–79)", color: "#3B82F6", count: completed.filter((a) => (a.scores?.overall || 0) >= 60 && (a.scores?.overall || 0) < 80).length },
                { label: "Emerging (40–59)", color: "#F59E0B", count: completed.filter((a) => (a.scores?.overall || 0) >= 40 && (a.scores?.overall || 0) < 60).length },
                { label: "Foundation Needed (<40)", color: "#EF4444", count: completed.filter((a) => (a.scores?.overall || 0) < 40).length },
              ].map((tier) => (
                <div key={tier.label} className="flex items-center gap-3">
                  <div
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: tier.color }}
                  />
                  <span className="text-sm flex-1">{tier.label}</span>
                  <span className="text-xl font-bold" style={{ color: tier.color }}>
                    {tier.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pillar Averages */}
          <div className="card !p-7">
            <h3 className="text-base font-semibold mb-5">
              Pillar Averages<span className="text-brand-red-500">.</span>
            </h3>
            <div className="flex flex-col gap-4">
              {PILLARS.map((pillar) => {
                const avg = completed.length
                  ? Math.round(
                      completed.reduce(
                        (s, a) =>
                          s +
                          (a.scores?.[pillar.id as keyof typeof a.scores] || 0),
                        0
                      ) / completed.length
                    )
                  : 0;
                const tier = getReadinessTier(avg);
                return (
                  <div key={pillar.id}>
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-sm font-medium">
                        {pillar.icon} {pillar.name}
                      </span>
                      <span
                        className="text-sm font-bold"
                        style={{ color: tier.color }}
                      >
                        {avg}
                      </span>
                    </div>
                    <div className="h-1.5 bg-brand-border rounded-full">
                      <div
                        className="h-full rounded-full transition-all duration-700 ease-out"
                        style={{
                          width: `${avg}%`,
                          backgroundColor: tier.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
