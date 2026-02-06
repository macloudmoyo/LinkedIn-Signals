import {
  ArrowLeft,
  ExternalLink,
  Copy,
  Check,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import type { ScoredLead, Lead, OutreachStatus } from '../../types';
import { TemperatureBadge } from '../common/TemperatureBadge';
import { ScoreBar } from '../common/ScoreBar';
import {
  VERTICAL_LABELS,
  COMPANY_STAGE_LABELS,
  OUTREACH_STATUS_LABELS,
  OUTREACH_STATUS_COLOURS,
  VELOCITY_CONFIG,
  formatDate,
} from '../../utils/helpers';
import { TIER_LABELS } from '../../utils/signals';

interface Props {
  lead: ScoredLead;
  onBack: () => void;
  onUpdate: (lead: Lead) => void;
  onDelete: (id: string) => void;
}

export function LeadDetail({ lead, onBack, onUpdate, onDelete }: Props) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [notes, setNotes] = useState(lead.notes);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const velocityConf = VELOCITY_CONFIG[lead.engagementVelocity];
  const VelocityIcon =
    lead.engagementVelocity === 'accelerating'
      ? TrendingUp
      : lead.engagementVelocity === 'declining'
        ? TrendingDown
        : lead.engagementVelocity === 'new'
          ? Sparkles
          : Minus;

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleStatusChange = (status: OutreachStatus) => {
    onUpdate({
      ...lead,
      outreachStatus: status,
      lastUpdated: new Date().toISOString(),
    });
  };

  const handleNotesBlur = () => {
    if (notes !== lead.notes) {
      onUpdate({
        ...lead,
        notes,
        lastUpdated: new Date().toISOString(),
      });
    }
  };

  const signalsByTier = {
    tier1: lead.signals.filter((s) => s.tier === 'tier1'),
    tier2: lead.signals.filter((s) => s.tier === 'tier2'),
    tier3: lead.signals.filter((s) => s.tier === 'tier3'),
    tier4: lead.signals.filter((s) => s.tier === 'tier4'),
  };

  return (
    <div className="space-y-6">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-sm text-text-secondary hover:text-brand"
      >
        <ArrowLeft size={16} />
        Back to dashboard
      </button>

      {/* Header */}
      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-text-primary">
                {lead.name}
              </h2>
              {lead.linkedinUrl && (
                <a
                  href={lead.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted hover:text-brand-light"
                >
                  <ExternalLink size={16} />
                </a>
              )}
            </div>
            <p className="mt-1 text-text-secondary">
              {lead.jobTitle} at {lead.company}
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className={`rounded px-2 py-0.5 text-xs font-medium ${
                  lead.vertical === 'fintech'
                    ? 'bg-blue-50 text-blue-700'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {VERTICAL_LABELS[lead.vertical]}
                {lead.fintechMultiplied && ' (1.5x multiplier)'}
              </span>
              <span className="rounded bg-surface-tertiary px-2 py-0.5 text-xs text-text-secondary">
                {COMPANY_STAGE_LABELS[lead.companyStage]}
              </span>
              {lead.companySize && (
                <span className="rounded bg-surface-tertiary px-2 py-0.5 text-xs text-text-secondary">
                  {lead.companySize} employees
                </span>
              )}
              {lead.geography && (
                <span className="rounded bg-surface-tertiary px-2 py-0.5 text-xs text-text-secondary">
                  {lead.geography}
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <TemperatureBadge
              temperature={lead.temperature}
              score={Math.round(lead.weightedScore)}
              size="lg"
            />
            <div
              className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${velocityConf.classes}`}
            >
              <VelocityIcon size={12} />
              {velocityConf.label} engagement
            </div>
            <span className="text-xs text-text-muted">
              Added {formatDate(lead.dateAdded)}
            </span>
          </div>
        </div>

        {/* Outreach status + delete */}
        <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <span className="text-sm text-text-secondary">Status:</span>
            <select
              value={lead.outreachStatus}
              onChange={(e) =>
                handleStatusChange(e.target.value as OutreachStatus)
              }
              className={`rounded-md border border-border px-2 py-1 text-sm font-medium ${OUTREACH_STATUS_COLOURS[lead.outreachStatus]} focus:outline-none`}
            >
              {Object.entries(OUTREACH_STATUS_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            {showDeleteConfirm ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-red-600">Delete this lead?</span>
                <button
                  onClick={() => {
                    onDelete(lead.id);
                    onBack();
                  }}
                  className="rounded bg-red-600 px-3 py-1 text-sm text-white hover:bg-red-700"
                >
                  Yes, delete
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="rounded border border-border px-3 py-1 text-sm hover:bg-surface-tertiary"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-1 text-sm text-text-muted hover:text-red-600"
              >
                <Trash2 size={14} />
                Delete
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Score Breakdown */}
        <div className="rounded-lg border border-border bg-surface p-6">
          <h3 className="mb-4 text-lg font-semibold text-text-primary">
            Score Breakdown
          </h3>
          <div className="mb-4 text-center">
            <span className="text-4xl font-bold text-text-primary">
              {Math.round(lead.weightedScore)}
            </span>
            <span className="text-lg text-text-muted"> / 100</span>
          </div>
          <div className="space-y-3">
            <ScoreBar
              label="Tier 1: Direct Engagement (40%)"
              score={lead.tier1Score}
              colour="bg-red-500"
            />
            <ScoreBar
              label="Tier 2: Content Signals (25%)"
              score={lead.tier2Score}
              colour="bg-orange-500"
            />
            <ScoreBar
              label="Tier 3: Relationship (15%)"
              score={lead.tier3Score}
              colour="bg-blue-500"
            />
            <ScoreBar
              label="Tier 4: ICP Fit (20%)"
              score={lead.tier4Score}
              colour="bg-green-500"
            />
          </div>
          {lead.fintechMultiplied && (
            <p className="mt-3 text-xs text-blue-600">
              * Fintech multiplier (1.5x) applied to final score
            </p>
          )}
        </div>

        {/* Notes */}
        <div className="rounded-lg border border-border bg-surface p-6">
          <h3 className="mb-4 text-lg font-semibold text-text-primary">
            Notes
          </h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            onBlur={handleNotesBlur}
            placeholder="Add notes about this lead (e.g. 'Met at FinTech Connect event', 'Referred by Katie Hayes')"
            className="h-40 w-full rounded-md border border-border bg-surface-secondary p-3 text-sm text-text-primary placeholder-text-muted focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
          />
        </div>
      </div>

      {/* Signal Breakdown */}
      <div className="rounded-lg border border-border bg-surface p-6">
        <h3 className="mb-4 text-lg font-semibold text-text-primary">
          Signal Breakdown
        </h3>
        {lead.signals.length === 0 ? (
          <p className="text-sm text-text-muted">
            No signals recorded yet for this lead.
          </p>
        ) : (
          <div className="space-y-4">
            {Object.entries(signalsByTier).map(
              ([tier, signals]) =>
                signals.length > 0 && (
                  <div key={tier}>
                    <h4 className="mb-2 text-sm font-medium text-text-secondary">
                      {TIER_LABELS[tier]}
                    </h4>
                    <div className="space-y-1">
                      {signals.map((signal) => (
                        <div
                          key={signal.id}
                          className="flex items-start justify-between rounded bg-surface-secondary px-3 py-2"
                        >
                          <div>
                            <span className="text-sm font-medium text-text-primary">
                              {signal.label}
                            </span>
                            {signal.context && (
                              <p className="mt-0.5 text-xs text-text-muted italic">
                                &ldquo;{signal.context}&rdquo;
                              </p>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-xs text-text-muted">
                            {signal.count > 1 && (
                              <span>x{signal.count}</span>
                            )}
                            <span>{signal.basePoints}pts</span>
                            <span>{formatDate(signal.dateRecorded)}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
            )}
          </div>
        )}
      </div>

      {/* Outreach Angles */}
      <div className="rounded-lg border border-border bg-surface p-6">
        <h3 className="mb-4 text-lg font-semibold text-text-primary">
          Suggested Outreach Angles
        </h3>
        <div className="space-y-4">
          {lead.outreachAngles.map((angle, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-surface-secondary p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="font-medium text-text-primary">
                    {angle.title}
                  </h4>
                  <p className="mt-0.5 text-xs text-text-muted">
                    Based on: {angle.basedOn}
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(angle.message, `angle-${i}`)}
                  className="flex-shrink-0 rounded border border-border p-1.5 text-text-muted hover:bg-surface hover:text-brand"
                  title="Copy to clipboard"
                >
                  {copiedId === `angle-${i}` ? (
                    <Check size={14} className="text-green-600" />
                  ) : (
                    <Copy size={14} />
                  )}
                </button>
              </div>
              <p className="mt-3 rounded bg-surface p-3 text-sm leading-relaxed text-text-primary">
                {angle.message}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
