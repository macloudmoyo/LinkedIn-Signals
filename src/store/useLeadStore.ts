import { useState, useEffect, useCallback } from 'react';
import type { Lead, ScoredLead, DashboardFilters } from '../types';
import { scoreAndRankLeads, scoreLead } from '../utils/scoring';

const STORAGE_KEY = 'linkedin-signals-leads';

function loadLeads(): Lead[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveLeads(leads: Lead[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
}

export function useLeadStore() {
  const [leads, setLeads] = useState<Lead[]>(loadLeads);
  const [scoredLeads, setScoredLeads] = useState<ScoredLead[]>([]);

  // Recompute scores whenever leads change
  useEffect(() => {
    const scored = scoreAndRankLeads(leads);
    setScoredLeads(scored);
    saveLeads(leads);
  }, [leads]);

  const addLead = useCallback((lead: Lead) => {
    setLeads((prev) => [...prev, lead]);
  }, []);

  const updateLead = useCallback((updated: Lead) => {
    setLeads((prev) =>
      prev.map((l) => (l.id === updated.id ? updated : l))
    );
  }, []);

  const deleteLead = useCallback((id: string) => {
    setLeads((prev) => prev.filter((l) => l.id !== id));
  }, []);

  const importLeads = useCallback((newLeads: Lead[]) => {
    setLeads((prev) => [...prev, ...newLeads]);
  }, []);

  const getLeadById = useCallback(
    (id: string): ScoredLead | undefined => {
      const lead = leads.find((l) => l.id === id);
      if (!lead) return undefined;
      return scoreLead(lead);
    },
    [leads]
  );

  return {
    leads,
    scoredLeads,
    addLead,
    updateLead,
    deleteLead,
    importLeads,
    getLeadById,
  };
}

// Filter and sort scored leads
export function filterLeads(
  leads: ScoredLead[],
  filters: DashboardFilters
): ScoredLead[] {
  let filtered = [...leads];

  // Temperature filter
  if (filters.temperature !== 'all') {
    filtered = filtered.filter((l) => l.temperature === filters.temperature);
  }

  // Vertical filter
  if (filters.vertical !== 'all') {
    filtered = filtered.filter((l) => l.vertical === filters.vertical);
  }

  // Fintech-only toggle
  if (filters.fintechOnly) {
    filtered = filtered.filter((l) => l.vertical === 'fintech');
  }

  // Signal tier filter — lead must have at least one signal in that tier
  if (filters.signalTier !== 'all') {
    filtered = filtered.filter((l) =>
      l.signals.some((s) => s.tier === filters.signalTier)
    );
  }

  // Outreach status filter
  if (filters.outreachStatus !== 'all') {
    filtered = filtered.filter(
      (l) => l.outreachStatus === filters.outreachStatus
    );
  }

  // Search
  if (filters.searchQuery.trim()) {
    const q = filters.searchQuery.toLowerCase();
    filtered = filtered.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.company.toLowerCase().includes(q) ||
        l.jobTitle.toLowerCase().includes(q)
    );
  }

  // Sort
  filtered.sort((a, b) => {
    const dir = filters.sortDirection === 'asc' ? 1 : -1;
    switch (filters.sortBy) {
      case 'score':
        return (a.weightedScore - b.weightedScore) * dir;
      case 'name':
        return a.name.localeCompare(b.name) * dir;
      case 'dateAdded':
        return (
          (new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime()) *
          dir
        );
      case 'lastUpdated':
        return (
          (new Date(a.lastUpdated).getTime() -
            new Date(b.lastUpdated).getTime()) *
          dir
        );
      default:
        return 0;
    }
  });

  return filtered;
}
