import {
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
} from 'lucide-react';
import type { ScoredLead } from '../../types';
import { TemperatureBadge } from '../common/TemperatureBadge';
import {
  VERTICAL_LABELS,
  OUTREACH_STATUS_LABELS,
  OUTREACH_STATUS_COLOURS,
  VELOCITY_CONFIG,
  formatDate,
} from '../../utils/helpers';
import { TIER_LABELS } from '../../utils/signals';

interface Props {
  lead: ScoredLead;
  onClick: () => void;
}

export function LeadRow({ lead, onClick }: Props) {
  const velocityConf = VELOCITY_CONFIG[lead.engagementVelocity];

  const VelocityIcon =
    lead.engagementVelocity === 'accelerating'
      ? TrendingUp
      : lead.engagementVelocity === 'declining'
        ? TrendingDown
        : lead.engagementVelocity === 'new'
          ? Sparkles
          : Minus;

  const tierCounts = {
    tier1: lead.signals.filter((s) => s.tier === 'tier1').length,
    tier2: lead.signals.filter((s) => s.tier === 'tier2').length,
    tier3: lead.signals.filter((s) => s.tier === 'tier3').length,
    tier4: lead.signals.filter((s) => s.tier === 'tier4').length,
  };

  return (
    <div
      onClick={onClick}
      className="group flex cursor-pointer items-center gap-4 rounded-lg border border-border bg-surface p-4 transition-all hover:border-brand-light hover:shadow-sm"
    >
      {/* Score circle */}
      <div className="flex h-14 w-14 flex-shrink-0 flex-col items-center justify-center rounded-full border-2 border-border bg-surface-secondary">
        <span className="text-lg font-bold text-text-primary">
          {Math.round(lead.weightedScore)}
        </span>
      </div>

      {/* Main info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="truncate font-semibold text-text-primary group-hover:text-brand">
            {lead.name}
          </h3>
          {lead.linkedinUrl && (
            <a
              href={lead.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-text-muted hover:text-brand-light"
            >
              <ExternalLink size={14} />
            </a>
          )}
        </div>
        <p className="truncate text-sm text-text-secondary">
          {lead.jobTitle} at {lead.company}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-2">
          <span
            className={`inline-block rounded px-1.5 py-0.5 text-xs font-medium ${
              lead.vertical === 'fintech'
                ? 'bg-blue-50 text-blue-700'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            {VERTICAL_LABELS[lead.vertical]}
            {lead.fintechMultiplied && ' (1.5x)'}
          </span>
          <span
            className={`rounded px-1.5 py-0.5 text-xs font-medium ${OUTREACH_STATUS_COLOURS[lead.outreachStatus]}`}
          >
            {OUTREACH_STATUS_LABELS[lead.outreachStatus]}
          </span>
        </div>
      </div>

      {/* Signal counts */}
      <div className="hidden flex-shrink-0 gap-1 md:flex">
        {Object.entries(tierCounts).map(
          ([tier, count]) =>
            count > 0 && (
              <span
                key={tier}
                className="rounded bg-surface-tertiary px-2 py-1 text-xs text-text-secondary"
                title={TIER_LABELS[tier]}
              >
                T{tier.slice(-1)}: {count}
              </span>
            )
        )}
      </div>

      {/* Velocity */}
      <div
        className={`hidden flex-shrink-0 items-center gap-1 rounded-full px-2 py-1 text-xs font-medium lg:flex ${velocityConf.classes}`}
      >
        <VelocityIcon size={12} />
        {velocityConf.label}
      </div>

      {/* Temperature + date */}
      <div className="flex flex-shrink-0 flex-col items-end gap-1">
        <TemperatureBadge
          temperature={lead.temperature}
          score={Math.round(lead.weightedScore)}
          size="sm"
        />
        <span className="text-xs text-text-muted">
          {formatDate(lead.dateAdded)}
        </span>
      </div>
    </div>
  );
}
