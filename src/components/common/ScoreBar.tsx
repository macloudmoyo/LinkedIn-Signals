interface Props {
  score: number;
  max?: number;
  label: string;
  colour: string;
}

export function ScoreBar({ score, max = 100, label, colour }: Props) {
  const pct = Math.min((score / max) * 100, 100);

  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-text-secondary">{label}</span>
        <span className="font-medium">{score}</span>
      </div>
      <div className="h-2 rounded-full bg-surface-tertiary">
        <div
          className={`h-2 rounded-full ${colour} transition-all duration-300`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
