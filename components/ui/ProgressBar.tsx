interface ProgressBarProps {
  current: number;
  total: number;
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const pct = (current / total) * 100;

  return (
    <div className="w-full h-1 bg-brand-border">
      <div
        className="h-full bg-brand-red-500 rounded-r-sm transition-all duration-400 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
