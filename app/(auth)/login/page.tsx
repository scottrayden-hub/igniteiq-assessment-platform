"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const result = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false,
    });

    if (result?.error) {
      setError(result.error);
      setLoading(false);
    } else {
      // Check role to determine redirect
      const res = await fetch("/api/auth/me");
      const user = await res.json();
      if (user.role === "ADMIN") {
        router.push("/dashboard");
      } else {
        router.push("/assessment");
      }
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center items-center px-6 bg-brand-background">
      <div className="w-full max-w-[420px]">
        <div className="text-center mb-10">
          <Logo size="lg" href="/" />
          <h2 className="text-2xl font-bold mt-6 mb-2">
            Welcome Back<span className="text-brand-red-500">.</span>
          </h2>
          <p className="text-brand-muted">
            Log in to continue your assessment or view results
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-button text-red-600 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="text-sm font-medium text-brand-muted block mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input"
              placeholder="you@company.com"
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-brand-muted block mb-1.5">
              Password
            </label>
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="input"
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn-primary w-full mt-2" disabled={loading}>
            {loading ? "Logging in..." : "Log In"}
          </button>

          <p className="text-sm text-brand-muted text-center mt-2">
            Don't have an account?{" "}
            <Link href="/signup" className="text-brand-red-500 font-semibold hover:underline">
              Sign up free
            </Link>
          </p>

          <Link
            href="/"
            className="text-sm text-slate-400 text-center mt-1 hover:text-brand-muted transition-colors"
          >
            ← Back to home
          </Link>
        </form>
      </div>
    </div>
  );
}
