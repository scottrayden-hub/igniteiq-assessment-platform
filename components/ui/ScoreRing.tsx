"use client";

import { useState, useEffect } from "react";

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  delay?: number;
  showLabel?: boolean;
}

export function ScoreRing({
  score,
  size = 160,
  strokeWidth = 10,
  color = "#EF4444",
  delay = 0,
  showLabel = true,
}: ScoreRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0;
      const interval = setInterval(() => {
        current += 1;
        if (current > score) {
          clearInterval(interval);
          return;
        }
        setAnimatedScore(current);
      }, 15);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(timer);
  }, [score, delay]);

  const progress = (animatedScore / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-[50ms] ease-linear"
        />
      </svg>
      {showLabel && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span
            className="font-bold text-brand-slate-900 leading-none"
            style={{ fontSize: size * 0.28 }}
          >
            {animatedScore}
          </span>
          <span
            className="text-brand-muted font-medium mt-0.5"
            style={{ fontSize: size * 0.09 }}
          >
            out of 100
          </span>
        </div>
      )}
    </div>
  );
}
