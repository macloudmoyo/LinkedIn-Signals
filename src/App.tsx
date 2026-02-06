import { useState, useCallback } from 'react';
import { Layout, type View } from './components/common/Layout';
import { Dashboard } from './components/dashboard/Dashboard';
import { LeadDetail } from './components/leads/LeadDetail';
import { AddLeadForm } from './components/leads/AddLeadForm';
import { BulkImport } from './components/leads/BulkImport';
import { WeeklySummary } from './components/weekly/WeeklySummary';
import { useLeadStore } from './store/useLeadStore';
import type { Lead } from './types';

function App() {
  const {
    leads,
    scoredLeads,
    addLead,
    updateLead,
    deleteLead,
    importLeads,
    getLeadById,
  } = useLeadStore();

  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [editingLead, setEditingLead] = useState<Lead | undefined>(undefined);

  const handleSelectLead = useCallback((id: string) => {
    setSelectedLeadId(id);
    setCurrentView('detail');
  }, []);

  const handleNavigate = useCallback((view: View) => {
    setCurrentView(view);
    setSelectedLeadId(null);
    setEditingLead(undefined);
  }, []);

  const handleSaveLead = useCallback(
    (lead: Lead) => {
      if (editingLead) {
        updateLead(lead);
      } else {
        addLead(lead);
      }
      setEditingLead(undefined);
      setCurrentView('dashboard');
    },
    [editingLead, addLead, updateLead]
  );

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard leads={scoredLeads} onSelectLead={handleSelectLead} />
        );

      case 'detail': {
        const lead = selectedLeadId ? getLeadById(selectedLeadId) : undefined;
        if (!lead) {
          return (
            <div className="rounded-lg border border-border bg-surface p-12 text-center">
              <p className="text-text-secondary">Lead not found.</p>
              <button
                onClick={() => handleNavigate('dashboard')}
                className="mt-2 text-sm text-brand hover:underline"
              >
                Back to dashboard
              </button>
            </div>
          );
        }
        return (
          <LeadDetail
            lead={lead}
            onBack={() => handleNavigate('dashboard')}
            onUpdate={updateLead}
            onDelete={deleteLead}
          />
        );
      }

      case 'add':
        return (
          <AddLeadForm
            onSave={handleSaveLead}
            onCancel={() => handleNavigate('dashboard')}
            existingLead={editingLead}
          />
        );

      case 'bulk':
        return (
          <BulkImport
            onImport={(newLeads) => {
              importLeads(newLeads);
            }}
            onCancel={() => handleNavigate('dashboard')}
          />
        );

      case 'weekly':
        return (
          <WeeklySummary
            leads={scoredLeads}
            onSelectLead={handleSelectLead}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Layout
      currentView={currentView}
      onNavigate={handleNavigate}
      leadCount={leads.length}
    >
      {renderView()}
    </Layout>
  );
}

export default App;
