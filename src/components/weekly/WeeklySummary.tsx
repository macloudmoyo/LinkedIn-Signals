import {
  TrendingUp,
  TrendingDown,
  Flame,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import type { ScoredLead } from '../../types';
import { TemperatureBadge } from '../common/TemperatureBadge';
import {
  VERTICAL_LABELS,
  OUTREACH_STATUS_LABELS,
  formatDate,
} from '../../utils/helpers';

interface Props {
  leads: ScoredLead[];
  onSelectLead: (id: string) => void;
}

export function WeeklySummary({ leads, onSelectLead }: Props) {
  const now = new Date();
  const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const fourteenDaysAgo = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

  // Top 10 hottest leads
  const top10 = leads.slice(0, 10);

  // Leads added this week
  const addedThisWeek = leads.filter(
    (l) => new Date(l.dateAdded) >= sevenDaysAgo
  );

  // Leads with accelerating engagement
  const accelerating = leads.filter(
    (l) => l.engagementVelocity === 'accelerating'
  );

  // Leads with recent signals (signals recorded this week)
  const withRecentSignals = leads.filter((l) =>
    l.signals.some((s) => new Date(s.dateRecorded) >= sevenDaysAgo)
  );

  // Leads not yet contacted but warm/hot
  const readyToContact = leads.filter(
    (l) =>
      l.outreachStatus === 'not_contacted' &&
      (l.temperature === 'hot' || l.temperature === 'warm')
  );

  // Score movers — compare with signals this vs last week
  const scoreMovers = leads
    .map((lead) => {
      const thisWeekSignals = lead.signals.filter(
        (s) => new Date(s.dateRecorded) >= sevenDaysAgo
      );
      const lastWeekSignals = lead.signals.filter((s) => {
        const d = new Date(s.dateRecorded);
        return d >= fourteenDaysAgo && d < sevenDaysAgo;
      });
      const thisWeekPts = thisWeekSignals.reduce(
        (sum, s) => sum + s.basePoints * s.count,
        0
      );
      const lastWeekPts = lastWeekSignals.reduce(
        (sum, s) => sum + s.basePoints * s.count,
        0
      );
      return {
        lead,
        change: thisWeekPts - lastWeekPts,
        thisWeekPts,
      };
    })
    .filter((m) => m.change !== 0)
    .sort((a, b) => b.change - a.change);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-text-primary">Weekly Summary</h2>
        <p className="text-sm text-text-secondary">
          Week of {formatDate(sevenDaysAgo.toISOString())} —{' '}
          {formatDate(now.toISOString())}
        </p>
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-text-secondary">New This Week</p>
          <p className="text-2xl font-bold text-text-primary">
            {addedThisWeek.length}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-text-secondary">Active Signals</p>
          <p className="text-2xl font-bold text-text-primary">
            {withRecentSignals.length}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-text-secondary">Accelerating</p>
          <p className="text-2xl font-bold text-green-600">
            {accelerating.length}
          </p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-4">
          <p className="text-sm text-text-secondary">Ready to Contact</p>
          <p className="text-2xl font-bold text-orange-600">
            {readyToContact.length}
          </p>
        </div>
      </div>

      {/* Top 10 */}
      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="mb-4 flex items-center gap-2">
          <Flame size={18} className="text-red-500" />
          <h3 className="text-lg font-semibold text-text-primary">
            Top 10 Hottest Leads
          </h3>
        </div>
        {top10.length === 0 ? (
          <p className="text-sm text-text-muted">
            No leads tracked yet. Add some leads to see your weekly summary.
          </p>
        ) : (
          <div className="space-y-2">
            {top10.map((lead, i) => (
              <button
                key={lead.id}
                onClick={() => onSelectLead(lead.id)}
                className="flex w-full items-center gap-3 rounded-md p-3 text-left transition-colors hover:bg-surface-secondary"
              >
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-surface-tertiary text-sm font-bold text-text-secondary">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-text-primary">
                      {lead.name}
                    </span>
                    <span
                      className={`rounded px-1.5 py-0.5 text-xs ${
                        lead.vertical === 'fintech'
                          ? 'bg-blue-50 text-blue-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {VERTICAL_LABELS[lead.vertical]}
                    </span>
                  </div>
                  <p className="truncate text-xs text-text-muted">
                    {lead.jobTitle} at {lead.company}
                  </p>
                </div>
                <TemperatureBadge
                  temperature={lead.temperature}
                  score={Math.round(lead.weightedScore)}
                  size="sm"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Score movers */}
      {scoreMovers.length > 0 && (
        <div className="rounded-lg border border-border bg-surface p-6">
          <div className="mb-4 flex items-center gap-2">
            <ArrowUpRight size={18} className="text-green-600" />
            <h3 className="text-lg font-semibold text-text-primary">
              Biggest Score Changes
            </h3>
          </div>
          <div className="space-y-2">
            {scoreMovers.slice(0, 10).map(({ lead, change }) => (
              <button
                key={lead.id}
                onClick={() => onSelectLead(lead.id)}
                className="flex w-full items-center justify-between rounded-md p-3 text-left hover:bg-surface-secondary"
              >
                <div>
                  <span className="font-medium text-text-primary">
                    {lead.name}
                  </span>
                  <span className="ml-2 text-sm text-text-muted">
                    {lead.company}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {change > 0 ? (
                    <TrendingUp size={14} className="text-green-600" />
                  ) : (
                    <TrendingDown size={14} className="text-red-500" />
                  )}
                  <span
                    className={`font-medium ${change > 0 ? 'text-green-600' : 'text-red-500'}`}
                  >
                    {change > 0 ? '+' : ''}
                    {change} pts
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Ready to contact */}
      {readyToContact.length > 0 && (
        <div className="rounded-lg border border-orange-200 bg-orange-50 p-6">
          <div className="mb-4 flex items-center gap-2">
            <Clock size={18} className="text-orange-600" />
            <h3 className="text-lg font-semibold text-orange-800">
              Awaiting Outreach ({readyToContact.length})
            </h3>
          </div>
          <p className="mb-3 text-sm text-orange-700">
            These warm/hot leads haven&apos;t been contacted yet — consider
            reaching out.
          </p>
          <div className="space-y-2">
            {readyToContact.slice(0, 5).map((lead) => (
              <button
                key={lead.id}
                onClick={() => onSelectLead(lead.id)}
                className="flex w-full items-center justify-between rounded-md bg-white/60 p-3 text-left hover:bg-white"
              >
                <div>
                  <span className="font-medium text-text-primary">
                    {lead.name}
                  </span>
                  <span className="ml-2 text-sm text-text-muted">
                    {lead.jobTitle} at {lead.company}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted">
                    {OUTREACH_STATUS_LABELS[lead.outreachStatus]}
                  </span>
                  <TemperatureBadge
                    temperature={lead.temperature}
                    score={Math.round(lead.weightedScore)}
                    size="sm"
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
