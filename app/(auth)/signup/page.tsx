"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";

export default function SignupPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong");
        setLoading(false);
        return;
      }

      // Auto-login after signup
      const { signIn } = await import("next-auth/react");
      const result = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (result?.ok) {
        router.push("/assessment");
      } else {
        router.push("/login");
      }
    } catch (err) {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* ── Left Panel ────────────────────── */}
      <div className="hidden lg:flex flex-1 bg-brand-hero text-white flex-col justify-center px-16">
        <Logo size="lg" href="/" />
        <h2 className="text-4xl font-bold leading-tight mt-8 mb-4 tracking-tight">
          Own Your
          <br />
          <span className="text-brand-red-500">Intelligence.</span>
        </h2>
        <p className="text-base leading-relaxed text-white/60 max-w-[400px]">
          Create your IgniteIQ account to take the free AI Readiness Assessment
          and see exactly where your business stands.
        </p>

        <div className="mt-12 flex flex-col gap-5">
          {[
            "Personalized AI Readiness Scorecard",
            "Actionable insights across 3 core pillars",
            "Clear roadmap to your AI-native future",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-brand-red-500/15 flex items-center justify-center shrink-0">
                <span className="text-brand-red-500 text-xs font-bold">✓</span>
              </div>
              <span className="text-sm text-white/80">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Right Panel - Form ────────────── */}
      <div className="flex-1 flex flex-col justify-center px-8 lg:px-16 py-12 bg-brand-background">
        <Link
          href="/"
          className="text-sm text-brand-muted mb-8 hover:text-brand-slate-900 transition-colors"
        >
          ← Back
        </Link>

        <h2 className="text-3xl font-bold mb-2">
          Create Your Account<span className="text-brand-red-500">.</span>
        </h2>
        <p className="text-brand-muted mb-8">
          Get started with your free AI Readiness Assessment
        </p>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-button text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-[420px]">
          <div>
            <label className="text-sm font-medium text-brand-muted block mb-1.5">
              Full Name *
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="input"
              placeholder="John Smith"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-muted block mb-1.5">
              Work Email *
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input"
              placeholder="john@company.com"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-muted block mb-1.5">
              Company Name *
            </label>
            <input
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="input"
              placeholder="Comfort Air HVAC"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-muted block mb-1.5">
              Phone (optional)
            </label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input"
              placeholder="(555) 123-4567"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-muted block mb-1.5">
              Create Password *
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input"
              placeholder="Min. 8 characters"
              required
              minLength={8}
            />
          </div>

          <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account & Start Assessment"}
          </button>

          <p className="text-sm text-brand-muted text-center mt-2">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-red-500 font-semibold hover:underline">
              Log in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
