import { Flame, Users, Eye, Snowflake } from 'lucide-react';
import type { ScoredLead } from '../../types';

interface Props {
  leads: ScoredLead[];
}

export function StatsCards({ leads }: Props) {
  const hot = leads.filter((l) => l.temperature === 'hot').length;
  const warm = leads.filter((l) => l.temperature === 'warm').length;
  const interested = leads.filter((l) => l.temperature === 'interested').length;
  const cold = leads.filter((l) => l.temperature === 'cold').length;
  const accelerating = leads.filter(
    (l) => l.engagementVelocity === 'accelerating'
  ).length;

  const cards = [
    {
      label: 'Hot Leads',
      value: hot,
      icon: <Flame size={20} />,
      colour: 'text-red-500 bg-red-50',
    },
    {
      label: 'Warm Leads',
      value: warm,
      icon: <Flame size={20} />,
      colour: 'text-orange-500 bg-orange-50',
    },
    {
      label: 'Interested',
      value: interested,
      icon: <Eye size={20} />,
      colour: 'text-yellow-600 bg-yellow-50',
    },
    {
      label: 'Cold but Qualified',
      value: cold,
      icon: <Snowflake size={20} />,
      colour: 'text-slate-500 bg-slate-50',
    },
    {
      label: 'Accelerating',
      value: accelerating,
      icon: <Users size={20} />,
      colour: 'text-green-600 bg-green-50',
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-lg border border-border bg-surface p-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-secondary">{card.label}</span>
            <span className={`rounded-lg p-1.5 ${card.colour}`}>
              {card.icon}
            </span>
          </div>
          <p className="mt-2 text-2xl font-bold text-text-primary">
            {card.value}
          </p>
        </div>
      ))}
    </div>
  );
}
