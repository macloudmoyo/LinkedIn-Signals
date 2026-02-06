import { useState } from 'react';
import { Upload, FileText, AlertCircle, CheckCircle } from 'lucide-react';
import type { Lead } from '../../types';
import { parseCSV } from '../../utils/csv';

interface Props {
  onImport: (leads: Lead[]) => void;
  onCancel: () => void;
}

const EXAMPLE_CSV = `name,jobTitle,company,vertical,companyStage,companySize,geography,linkedinUrl,signals,notes
Sarah Thompson,VP Marketing,PayBridge,fintech,series_b,120,London UK,,commented_substantive;posts_funding_round;title_match_exact,Met at FinTech Connect
James Liu,Head of Growth,HealthStack,healthtech,series_a,80,Manchester UK,,liked_multiple;posts_demand_gen;company_stage_match,
Emily Carter,CMO,LendFlow,fintech,series_c,250,London UK,,shared_with_commentary;posts_paid_media_challenges;title_match_exact;vertical_fintech,Referred by Katie Hayes`;

export function BulkImport({ onImport, onCancel }: Props) {
  const [csvText, setCsvText] = useState('');
  const [preview, setPreview] = useState<Lead[] | null>(null);
  const [error, setError] = useState('');
  const [imported, setImported] = useState(false);

  const handlePreview = () => {
    setError('');
    try {
      const leads = parseCSV(csvText);
      if (leads.length === 0) {
        setError(
          'No valid leads found. Check your CSV format — you need at least a header row and one data row with name, jobTitle, and company columns.'
        );
        return;
      }
      setPreview(leads);
    } catch {
      setError('Failed to parse CSV. Please check the format and try again.');
    }
  };

  const handleImport = () => {
    if (preview && preview.length > 0) {
      onImport(preview);
      setImported(true);
    }
  };

  const loadExample = () => {
    setCsvText(EXAMPLE_CSV);
    setPreview(null);
    setImported(false);
  };

  if (imported) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-12 text-center">
        <CheckCircle size={48} className="mx-auto text-green-600" />
        <h3 className="mt-4 text-lg font-semibold text-green-800">
          Successfully imported {preview?.length} lead
          {preview && preview.length !== 1 ? 's' : ''}!
        </h3>
        <p className="mt-2 text-sm text-green-700">
          Your leads have been scored and added to the dashboard.
        </p>
        <button
          onClick={onCancel}
          className="mt-4 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
        >
          Go to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-text-primary">Bulk Import</h2>
          <p className="text-sm text-text-secondary">
            Paste CSV data to import multiple leads at once
          </p>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-surface p-6">
        <div className="mb-4 flex items-start gap-2 rounded-md bg-blue-50 p-3">
          <FileText size={16} className="mt-0.5 flex-shrink-0 text-blue-600" />
          <div className="text-sm text-blue-800">
            <p className="font-medium">CSV Format</p>
            <p className="mt-1">
              Headers: name, jobTitle, company, vertical, companyStage,
              companySize, geography, linkedinUrl, signals, notes
            </p>
            <p className="mt-1">
              Signals column: semicolon-separated signal keys (e.g.{' '}
              <code className="rounded bg-blue-100 px-1">
                commented_substantive;posts_funding_round;title_match_exact
              </code>
              )
            </p>
            <button
              onClick={loadExample}
              className="mt-2 text-blue-600 underline hover:text-blue-800"
            >
              Load example data
            </button>
          </div>
        </div>

        <textarea
          value={csvText}
          onChange={(e) => {
            setCsvText(e.target.value);
            setPreview(null);
            setError('');
          }}
          placeholder="Paste your CSV data here..."
          rows={10}
          className="w-full rounded-md border border-border bg-surface-secondary p-3 font-mono text-sm text-text-primary placeholder-text-muted focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light"
        />

        {error && (
          <div className="mt-3 flex items-center gap-2 text-sm text-red-600">
            <AlertCircle size={14} />
            {error}
          </div>
        )}

        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={handlePreview}
            disabled={!csvText.trim()}
            className="flex items-center gap-2 rounded-md bg-brand px-4 py-2 text-sm font-medium text-white hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            Preview Import
          </button>
          <button
            onClick={onCancel}
            className="rounded-md border border-border px-4 py-2 text-sm font-medium text-text-secondary hover:bg-surface-tertiary"
          >
            Cancel
          </button>
        </div>
      </div>

      {/* Preview */}
      {preview && preview.length > 0 && (
        <div className="rounded-lg border border-border bg-surface p-6">
          <h3 className="mb-4 text-lg font-semibold text-text-primary">
            Preview ({preview.length} lead{preview.length !== 1 ? 's' : ''}{' '}
            found)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-border text-text-muted">
                  <th className="pb-2 pr-4 font-medium">Name</th>
                  <th className="pb-2 pr-4 font-medium">Title</th>
                  <th className="pb-2 pr-4 font-medium">Company</th>
                  <th className="pb-2 pr-4 font-medium">Vertical</th>
                  <th className="pb-2 font-medium">Signals</th>
                </tr>
              </thead>
              <tbody>
                {preview.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b border-border last:border-0"
                  >
                    <td className="py-2 pr-4 font-medium text-text-primary">
                      {lead.name}
                    </td>
                    <td className="py-2 pr-4 text-text-secondary">
                      {lead.jobTitle}
                    </td>
                    <td className="py-2 pr-4 text-text-secondary">
                      {lead.company}
                    </td>
                    <td className="py-2 pr-4 text-text-secondary">
                      {lead.vertical}
                    </td>
                    <td className="py-2 text-text-secondary">
                      {lead.signals.length} signal
                      {lead.signals.length !== 1 ? 's' : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={handleImport}
            className="mt-4 flex items-center gap-2 rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700"
          >
            <Upload size={16} />
            Import {preview.length} Lead{preview.length !== 1 ? 's' : ''}
          </button>
        </div>
      )}
    </div>
  );
}
