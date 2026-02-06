export type SignalTier = 'tier1' | 'tier2' | 'tier3' | 'tier4';

export type Temperature = 'hot' | 'warm' | 'interested' | 'cold';

export type OutreachStatus =
  | 'not_contacted'
  | 'outreach_sent'
  | 'in_conversation'
  | 'converted'
  | 'not_interested';

export type Vertical =
  | 'fintech'
  | 'saas'
  | 'healthtech'
  | 'professional_services'
  | 'other_b2b';

export type CompanyStage =
  | 'pre_seed'
  | 'seed'
  | 'series_a'
  | 'series_b'
  | 'series_c'
  | 'growth'
  | 'enterprise'
  | 'unknown';

export interface Signal {
  id: string;
  tier: SignalTier;
  key: string;
  label: string;
  description: string;
  basePoints: number;
  dateRecorded: string; // ISO date
  context?: string; // free-text context about this signal
  count: number; // how many times this signal occurred
}

export interface Lead {
  id: string;
  name: string;
  linkedinUrl?: string;
  jobTitle: string;
  company: string;
  vertical: Vertical;
  companyStage: CompanyStage;
  companySize?: string; // e.g. "50-500"
  geography?: string;
  signals: Signal[];
  notes: string;
  outreachStatus: OutreachStatus;
  dateAdded: string; // ISO date
  lastUpdated: string; // ISO date
}

export interface ScoredLead extends Lead {
  totalScore: number;
  tier1Score: number;
  tier2Score: number;
  tier3Score: number;
  tier4Score: number;
  weightedScore: number;
  fintechMultiplied: boolean;
  temperature: Temperature;
  engagementVelocity: 'accelerating' | 'steady' | 'declining' | 'new';
  outreachAngles: OutreachAngle[];
}

export interface OutreachAngle {
  title: string;
  message: string;
  basedOn: string; // which signal(s) this is based on
}

export interface DashboardFilters {
  temperature: Temperature | 'all';
  vertical: Vertical | 'all';
  signalTier: SignalTier | 'all';
  outreachStatus: OutreachStatus | 'all';
  fintechOnly: boolean;
  searchQuery: string;
  sortBy: 'score' | 'name' | 'dateAdded' | 'lastUpdated';
  sortDirection: 'asc' | 'desc';
}

// Signal catalogue — all possible signals grouped by tier
export interface SignalDefinition {
  key: string;
  tier: SignalTier;
  label: string;
  description: string;
  basePoints: number;
}
