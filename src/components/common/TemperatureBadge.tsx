import { TEMPERATURE_CONFIG } from '../../utils/helpers';
import type { Temperature } from '../../types';

interface Props {
  temperature: Temperature;
  score: number;
  size?: 'sm' | 'md' | 'lg';
}

export function TemperatureBadge({ temperature, score, size = 'md' }: Props) {
  const config = TEMPERATURE_CONFIG[temperature];
  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
    lg: 'text-base px-3 py-1.5',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium ${config.classes} ${sizeClasses[size]}`}
    >
      <span>{config.emoji}</span>
      <span>{config.label}</span>
      <span className="opacity-70">({score})</span>
    </span>
  );
}
