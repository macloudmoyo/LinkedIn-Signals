import { Search, SlidersHorizontal } from 'lucide-react';
import type { DashboardFilters } from '../../types';
import {
  TEMPERATURE_CONFIG,
  OUTREACH_STATUS_LABELS,
  VERTICAL_LABELS,
} from '../../utils/helpers';
import { TIER_LABELS } from '../../utils/signals';

interface Props {
  filters: DashboardFilters;
  onChange: (filters: DashboardFilters) => void;
}

export function FilterBar({ filters, onChange }: Props) {
  const update = (partial: Partial<DashboardFilters>) =>
    onChange({ ...filters, ...partial });

  return (
    <div className="space-y-3 rounded-lg border border-border bg-surface p-4">
      <div className="flex items-center gap-2 text-sm font-medium text-text-primary">
        <SlidersHorizontal size={16} />
        Filters
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {/* Search */}
        <div className="relative sm:col-span-2 lg:col-span-4">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
          />
          <input
            type="text"
            placeholder="Search by name, company, or title..."
            value={filters.searchQuery}
            onChange={(e) => update({ searchQuery: e.target.value })}
            className="w-full rounded-md border border-border bg-surface-secondary py-2 pl-9 pr-3 text-sm text-text-primary placeholder-text-muted focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
          />
        </div>

        {/* Temperature */}
        <select
          value={filters.temperature}
          onChange={(e) =>
            update({ temperature: e.target.value as DashboardFilters['temperature'] })
          }
          className="rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm text-text-primary focus:border-brand-light focus:outline-none"
        >
          <option value="all">All Temperatures</option>
          {Object.entries(TEMPERATURE_CONFIG).map(([key, { label, emoji }]) => (
            <option key={key} value={key}>
              {emoji} {label}
            </option>
          ))}
        </select>

        {/* Vertical */}
        <select
          value={filters.vertical}
          onChange={(e) =>
            update({ vertical: e.target.value as DashboardFilters['vertical'] })
          }
          className="rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm text-text-primary focus:border-brand-light focus:outline-none"
        >
          <option value="all">All Verticals</option>
          {Object.entries(VERTICAL_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        {/* Signal Tier */}
        <select
          value={filters.signalTier}
          onChange={(e) =>
            update({ signalTier: e.target.value as DashboardFilters['signalTier'] })
          }
          className="rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm text-text-primary focus:border-brand-light focus:outline-none"
        >
          <option value="all">All Signal Tiers</option>
          {Object.entries(TIER_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        {/* Outreach Status */}
        <select
          value={filters.outreachStatus}
          onChange={(e) =>
            update({
              outreachStatus: e.target.value as DashboardFilters['outreachStatus'],
            })
          }
          className="rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm text-text-primary focus:border-brand-light focus:outline-none"
        >
          <option value="all">All Statuses</option>
          {Object.entries(OUTREACH_STATUS_LABELS).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-border pt-3">
        {/* Fintech-only toggle */}
        <label className="flex items-center gap-2 text-sm text-text-secondary">
          <input
            type="checkbox"
            checked={filters.fintechOnly}
            onChange={(e) => update({ fintechOnly: e.target.checked })}
            className="rounded border-border accent-brand"
          />
          Fintech only
        </label>

        {/* Sort */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-text-muted">Sort by:</span>
          <select
            value={filters.sortBy}
            onChange={(e) =>
              update({ sortBy: e.target.value as DashboardFilters['sortBy'] })
            }
            className="rounded border border-border bg-surface-secondary px-2 py-1 text-sm focus:border-brand-light focus:outline-none"
          >
            <option value="score">Score</option>
            <option value="name">Name</option>
            <option value="dateAdded">Date Added</option>
            <option value="lastUpdated">Last Updated</option>
          </select>
          <button
            onClick={() =>
              update({
                sortDirection:
                  filters.sortDirection === 'desc' ? 'asc' : 'desc',
              })
            }
            className="rounded border border-border bg-surface-secondary px-2 py-1 text-xs hover:bg-surface-tertiary"
          >
            {filters.sortDirection === 'desc' ? '↓ Desc' : '↑ Asc'}
          </button>
        </div>
      </div>
    </div>
  );
}
