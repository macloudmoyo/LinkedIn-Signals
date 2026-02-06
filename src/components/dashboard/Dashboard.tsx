import { useState } from 'react';
import { Download } from 'lucide-react';
import type { ScoredLead, DashboardFilters } from '../../types';
import { filterLeads } from '../../store/useLeadStore';
import { leadsToCSV } from '../../utils/csv';
import { FilterBar } from './FilterBar';
import { StatsCards } from './StatsCards';
import { LeadRow } from './LeadRow';

interface Props {
  leads: ScoredLead[];
  onSelectLead: (id: string) => void;
}

const DEFAULT_FILTERS: DashboardFilters = {
  temperature: 'all',
  vertical: 'all',
  signalTier: 'all',
  outreachStatus: 'all',
  fintechOnly: false,
  searchQuery: '',
  sortBy: 'score',
  sortDirection: 'desc',
};

export function Dashboard({ leads, onSelectLead }: Props) {
  const [filters, setFilters] = useState<DashboardFilters>(DEFAULT_FILTERS);
  const filtered = filterLeads(leads, filters);

  const handleExport = () => {
    const csv = leadsToCSV(
      filtered.map((l) => ({
        ...l,
      }))
    );
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `linkedin-signals-export-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <StatsCards leads={leads} />
      <FilterBar filters={filters} onChange={setFilters} />

      <div className="flex items-center justify-between">
        <p className="text-sm text-text-secondary">
          Showing {filtered.length} of {leads.length} leads
        </p>
        <button
          onClick={handleExport}
          className="flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-sm font-medium text-text-secondary hover:bg-surface-tertiary"
        >
          <Download size={14} />
          Export CSV
        </button>
      </div>

      <div className="space-y-2">
        {filtered.length === 0 ? (
          <div className="rounded-lg border border-border bg-surface p-12 text-center">
            <p className="text-text-secondary">No leads match your filters.</p>
            <p className="mt-1 text-sm text-text-muted">
              Try adjusting your filters or add some leads to get started.
            </p>
          </div>
        ) : (
          filtered.map((lead) => (
            <LeadRow
              key={lead.id}
              lead={lead}
              onClick={() => onSelectLead(lead.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
