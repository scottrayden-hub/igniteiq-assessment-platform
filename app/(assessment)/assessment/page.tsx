"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Logo } from "@/components/layout/Logo";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PILLARS, TOTAL_QUESTIONS } from "@/lib/questions";

export default function AssessmentPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [selectedIndex, setSelectedIndex] = useState<Record<string, number>>({});
  const [currentPillar, setCurrentPillar] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  const pillar = PILLARS[currentPillar];
  const question = pillar.questions[currentQuestion];
  const globalIndex =
    PILLARS.slice(0, currentPillar).reduce((s, p) => s + p.questions.length, 0) +
    currentQuestion;
  const answeredCount = Object.keys(answers).length;
  const isFirst = currentPillar === 0 && currentQuestion === 0;
  const isLast =
    currentPillar === PILLARS.length - 1 &&
    currentQuestion === pillar.questions.length - 1;
  const hasAnswer = selectedIndex[question.id] !== undefined;

  function handleSelect(optionIndex: number, value: number) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    setSelectedIndex((prev) => ({ ...prev, [question.id]: optionIndex }));
  }

  function goNext() {
    if (!hasAnswer) return;

    if (currentQuestion < pillar.questions.length - 1) {
      setCurrentQuestion((q) => q + 1);
    } else if (currentPillar < PILLARS.length - 1) {
      setCurrentPillar((p) => p + 1);
      setCurrentQuestion(0);
    } else {
      handleComplete();
    }
  }

  function goBack() {
    if (currentQuestion > 0) {
      setCurrentQuestion((q) => q - 1);
    } else if (currentPillar > 0) {
      setCurrentPillar((p) => p - 1);
      setCurrentQuestion(PILLARS[currentPillar - 1].questions.length - 1);
    }
  }

  async function handleComplete() {
    setSubmitting(true);
    try {
      const res = await fetch("/api/assessments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers }),
      });

      const data = await res.json();

      if (res.ok) {
        router.push(`/scorecard?id=${data.assessmentId}`);
      } else {
        alert("Error saving assessment. Please try again.");
        setSubmitting(false);
      }
    } catch (err) {
      alert("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-background">
        <div className="text-brand-muted">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-background page-enter">
      {/* ── Top Bar ─────────────────────────── */}
      <div className="border-b border-brand-border bg-white">
        <div className="flex justify-between items-center px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <Logo size="sm" href="/" />
          <span className="text-sm text-brand-muted">
            {answeredCount} of {TOTAL_QUESTIONS} questions answered
          </span>
        </div>
        <ProgressBar
          current={globalIndex + (hasAnswer ? 1 : 0)}
          total={TOTAL_QUESTIONS}
        />
      </div>

      {/* ── Question Area ───────────────────── */}
      <div className="max-w-[760px] mx-auto px-6 py-16">
        {/* Pillar header */}
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">{pillar.icon}</span>
          <span className="eyebrow">{pillar.name}</span>
          <span className="text-sm text-brand-muted ml-1">
            — Question {currentQuestion + 1} of {pillar.questions.length}
          </span>
        </div>

        <h2 className="text-2xl font-bold leading-snug mb-9 max-w-[640px]">
          {question.text}
        </h2>

        {/* Options */}
        <div className="flex flex-col gap-3">
          {question.options.map((opt, i) => {
            const isSelected = selectedIndex[question.id] === i;
            return (
              <button
                key={i}
                onClick={() => handleSelect(i, opt.value)}
                className={`option-card flex items-center gap-4 p-5 rounded-lg border text-left text-[15px] leading-relaxed ${
                  isSelected
                    ? "selected"
                    : "border-brand-border bg-white"
                }`}
              >
                <div
                  className={`w-[22px] h-[22px] rounded-full shrink-0 transition-all duration-150 box-border ${
                    isSelected
                      ? "border-[6px] border-brand-red-500 bg-white"
                      : "border-2 border-slate-300 bg-white"
                  }`}
                />
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-12">
          {!isFirst ? (
            <button onClick={goBack} className="btn-outline !py-3 !px-7">
              ← Back
            </button>
          ) : (
            <div />
          )}
          <button
            onClick={goNext}
            disabled={!hasAnswer || submitting}
            className={`${isLast ? "btn-primary" : "btn-secondary"} !py-3 !px-7 ${
              !hasAnswer ? "opacity-40 cursor-not-allowed" : ""
            }`}
          >
            {submitting
              ? "Calculating..."
              : isLast
              ? "View My Results"
              : "Next →"}
          </button>
        </div>
      </div>
    </div>
  );
}
