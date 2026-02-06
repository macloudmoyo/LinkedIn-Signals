import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Save, Plus, X } from 'lucide-react';
import type { Lead, Signal, Vertical, CompanyStage } from '../../types';
import { SIGNAL_DEFINITIONS, getSignalsByTier, TIER_LABELS } from '../../utils/signals';
import { VERTICAL_LABELS, COMPANY_STAGE_LABELS } from '../../utils/helpers';

interface Props {
  onSave: (lead: Lead) => void;
  onCancel: () => void;
  existingLead?: Lead;
}

interface SignalInput {
  key: string;
  enabled: boolean;
  context: string;
  count: number;
  dateRecorded: string;
}

export function AddLeadForm({ onSave, onCancel, existingLead }: Props) {
  const now = new Date().toISOString().slice(0, 10);

  const [name, setName] = useState(existingLead?.name || '');
  const [jobTitle, setJobTitle] = useState(existingLead?.jobTitle || '');
  const [company, setCompany] = useState(existingLead?.company || '');
  const [vertical, setVertical] = useState<Vertical>(
    existingLead?.vertical || 'fintech'
  );
  const [companyStage, setCompanyStage] = useState<CompanyStage>(
    existingLead?.companyStage || 'unknown'
  );
  const [companySize, setCompanySize] = useState(
    existingLead?.companySize || ''
  );
  const [geography, setGeography] = useState(existingLead?.geography || '');
  const [linkedinUrl, setLinkedinUrl] = useState(
    existingLead?.linkedinUrl || ''
  );
  const [notes, setNotes] = useState(existingLead?.notes || '');

  // Build signal inputs from definitions, pre-populate if editing
  const initialSignalInputs: SignalInput[] = SIGNAL_DEFINITIONS.map((def) => {
    const existing = existingLead?.signals.find((s) => s.key === def.key);
    return {
      key: def.key,
      enabled: !!existing,
      context: existing?.context || '',
      count: existing?.count || 1,
      dateRecorded: existing
        ? existing.dateRecorded.slice(0, 10)
        : now,
    };
  });

  const [signalInputs, setSignalInputs] =
    useState<SignalInput[]>(initialSignalInputs);

  const updateSignal = (key: string, partial: Partial<SignalInput>) => {
    setSignalInputs((prev) =>
      prev.map((s) => (s.key === key ? { ...s, ...partial } : s))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const signals: Signal[] = signalInputs
      .filter((s) => s.enabled)
      .map((s) => {
        const def = SIGNAL_DEFINITIONS.find((d) => d.key === s.key)!;
        return {
          id: uuidv4(),
          tier: def.tier,
          key: def.key,
          label: def.label,
          description: def.description,
          basePoints: def.basePoints,
          dateRecorded: new Date(s.dateRecorded).toISOString(),
          context: s.context || undefined,
          count: s.count,
        };
      });

    const lead: Lead = {
      id: existingLead?.id || uuidv4(),
      name,
      jobTitle,
      company,
      vertical,
      companyStage,
      companySize: companySize || undefined,
      geography: geography || undefined,
      linkedinUrl: linkedinUrl || undefined,
      signals,
      notes,
      outreachStatus: existingLead?.outreachStatus || 'not_contacted',
      dateAdded: existingLead?.dateAdded || new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
    };

    onSave(lead);
  };

  const tiers = ['tier1', 'tier2', 'tier3', 'tier4'] as const;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-text-primary">
          {existingLead ? 'Edit Lead' : 'Add New Lead'}
        </h2>
        <button
          type="button"
          onClick={onCancel}
          className="text-text-muted hover:text-text-primary"
        >
          <X size={20} />
        </button>
      </div>

      {/* Basic info */}
      <div className="rounded-lg border border-border bg-surface p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
          Lead Information
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sarah Thompson"
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              Job Title *
            </label>
            <input
              type="text"
              required
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. VP of Marketing"
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              Company *
            </label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. PayBridge"
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              LinkedIn URL
            </label>
            <input
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/..."
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              Vertical *
            </label>
            <select
              value={vertical}
              onChange={(e) => setVertical(e.target.value as Vertical)}
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none"
            >
              {Object.entries(VERTICAL_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              Company Stage
            </label>
            <select
              value={companyStage}
              onChange={(e) =>
                setCompanyStage(e.target.value as CompanyStage)
              }
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none"
            >
              {Object.entries(COMPANY_STAGE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              Company Size
            </label>
            <input
              type="text"
              value={companySize}
              onChange={(e) => setCompanySize(e.target.value)}
              placeholder="e.g. 50-200"
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-text-secondary">
              Geography
            </label>
            <input
              type="text"
              value={geography}
              onChange={(e) => setGeography(e.target.value)}
              placeholder="e.g. London, UK"
              className="w-full rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
            />
          </div>
        </div>
      </div>

      {/* Signals by tier */}
      {tiers.map((tier) => {
        const tierSignals = getSignalsByTier(tier);
        return (
          <div
            key={tier}
            className="rounded-lg border border-border bg-surface p-6"
          >
            <h3 className="mb-1 text-sm font-semibold uppercase tracking-wider text-text-muted">
              {TIER_LABELS[tier]}
            </h3>
            <p className="mb-4 text-xs text-text-muted">
              Check all signals that apply to this lead
            </p>
            <div className="space-y-3">
              {tierSignals.map((def) => {
                const input = signalInputs.find((s) => s.key === def.key)!;
                return (
                  <div
                    key={def.key}
                    className={`rounded-md border p-3 transition-colors ${
                      input.enabled
                        ? 'border-brand-light bg-blue-50/50'
                        : 'border-border bg-surface-secondary'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={input.enabled}
                        onChange={(e) =>
                          updateSignal(def.key, { enabled: e.target.checked })
                        }
                        className="mt-0.5 accent-brand"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-text-primary">
                            {def.label}
                          </span>
                          <span className="rounded bg-surface-tertiary px-1.5 py-0.5 text-xs text-text-muted">
                            {def.basePoints}pts
                          </span>
                        </div>
                        <p className="text-xs text-text-muted">
                          {def.description}
                        </p>

                        {input.enabled && (
                          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                            <input
                              type="text"
                              placeholder="Context (optional)"
                              value={input.context}
                              onChange={(e) =>
                                updateSignal(def.key, {
                                  context: e.target.value,
                                })
                              }
                              className="rounded border border-border bg-surface px-2 py-1 text-xs focus:border-brand-light focus:outline-none sm:col-span-1"
                            />
                            <div className="flex items-center gap-1">
                              <label className="text-xs text-text-muted">
                                Count:
                              </label>
                              <input
                                type="number"
                                min={1}
                                max={50}
                                value={input.count}
                                onChange={(e) =>
                                  updateSignal(def.key, {
                                    count: parseInt(e.target.value) || 1,
                                  })
                                }
                                className="w-16 rounded border border-border bg-surface px-2 py-1 text-xs focus:border-brand-light focus:outline-none"
                              />
                            </div>
                            <div className="flex items-center gap-1">
                              <label className="text-xs text-text-muted">
                                Date:
                              </label>
                              <input
                                type="date"
                                value={input.dateRecorded}
                                onChange={(e) =>
                                  updateSignal(def.key, {
                                    dateRecorded: e.target.value,
                                  })
                                }
                                className="rounded border border-border bg-surface px-2 py-1 text-xs focus:border-brand-light focus:outline-none"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Notes */}
      <div className="rounded-lg border border-border bg-surface p-6">
        <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-text-muted">
          Notes
        </h3>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add any additional notes about this lead..."
          rows={3}
          className="w-full rounded-md border border-border bg-surface-secondary p-3 text-sm focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-tertiary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark"
        >
          {existingLead ? (
            <>
              <Save size={16} />
              Update Lead
            </>
          ) : (
            <>
              <Plus size={16} />
              Add Lead
            </>
          )}
        </button>
      </div>
    </form>
  );
}
