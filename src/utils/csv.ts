import { v4 as uuidv4 } from 'uuid';
import type { Lead, Signal, Vertical, CompanyStage } from '../types';
import { getSignalDefinition } from './signals';

/**
 * Parse CSV/structured text for bulk lead import.
 *
 * Expected CSV format:
 * name,jobTitle,company,vertical,companyStage,companySize,geography,linkedinUrl,signals,notes
 *
 * signals column: semicolon-separated signal keys, e.g. "commented_substantive;posts_funding_round;title_match_exact"
 */
export function parseCSV(text: string): Lead[] {
  const lines = text.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map((h) => h.trim().toLowerCase());
  const leads: Lead[] = [];
  const now = new Date().toISOString();

  for (let i = 1; i < lines.length; i++) {
    const values = parseCSVLine(lines[i]);
    if (values.length < 3) continue; // need at least name, title, company

    const get = (col: string) => {
      const idx = headers.indexOf(col);
      return idx >= 0 && idx < values.length ? values[idx].trim() : '';
    };

    const signalKeys = get('signals')
      .split(';')
      .map((s) => s.trim())
      .filter(Boolean);

    const signals: Signal[] = signalKeys
      .map((key) => {
        const def = getSignalDefinition(key);
        if (!def) return null;
        return {
          id: uuidv4(),
          tier: def.tier,
          key: def.key,
          label: def.label,
          description: def.description,
          basePoints: def.basePoints,
          dateRecorded: now,
          count: 1,
        } satisfies Signal;
      })
      .filter((s): s is Signal => s !== null);

    const vertical = (get('vertical') || 'other_b2b') as Vertical;
    const stage = (get('companystage') || get('stage') || 'unknown') as CompanyStage;

    leads.push({
      id: uuidv4(),
      name: get('name') || `Lead ${i}`,
      jobTitle: get('jobtitle') || get('title') || '',
      company: get('company') || '',
      vertical,
      companyStage: stage,
      companySize: get('companysize') || get('size') || '',
      geography: get('geography') || get('geo') || '',
      linkedinUrl: get('linkedinurl') || get('url') || '',
      signals,
      notes: get('notes') || '',
      outreachStatus: 'not_contacted',
      dateAdded: now,
      lastUpdated: now,
    });
  }

  return leads;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}

export function leadsToCSV(leads: Lead[]): string {
  const headers = [
    'name',
    'jobTitle',
    'company',
    'vertical',
    'companyStage',
    'companySize',
    'geography',
    'linkedinUrl',
    'signals',
    'notes',
    'outreachStatus',
    'dateAdded',
  ];

  const rows = leads.map((lead) => {
    const signalKeys = lead.signals.map((s) => s.key).join(';');
    return [
      csvEscape(lead.name),
      csvEscape(lead.jobTitle),
      csvEscape(lead.company),
      lead.vertical,
      lead.companyStage,
      csvEscape(lead.companySize || ''),
      csvEscape(lead.geography || ''),
      csvEscape(lead.linkedinUrl || ''),
      csvEscape(signalKeys),
      csvEscape(lead.notes),
      lead.outreachStatus,
      lead.dateAdded,
    ].join(',');
  });

  return [headers.join(','), ...rows].join('\n');
}

function csvEscape(value: string): string {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}
