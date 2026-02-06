import type { Temperature, OutreachStatus, Vertical, CompanyStage } from '../types';

export const TEMPERATURE_CONFIG: Record<
  Temperature,
  { label: string; emoji: string; classes: string; bg: string }
> = {
  hot: {
    label: 'Hot',
    emoji: '🔥',
    classes: 'text-red-700 bg-red-50 border-red-200',
    bg: 'bg-red-500',
  },
  warm: {
    label: 'Warm',
    emoji: '🟠',
    classes: 'text-orange-700 bg-orange-50 border-orange-200',
    bg: 'bg-orange-500',
  },
  interested: {
    label: 'Interested',
    emoji: '🟡',
    classes: 'text-yellow-700 bg-yellow-50 border-yellow-200',
    bg: 'bg-yellow-500',
  },
  cold: {
    label: 'Cold but Qualified',
    emoji: '⚪',
    classes: 'text-slate-600 bg-slate-50 border-slate-200',
    bg: 'bg-slate-400',
  },
};

export const OUTREACH_STATUS_LABELS: Record<OutreachStatus, string> = {
  not_contacted: 'Not Contacted',
  outreach_sent: 'Outreach Sent',
  in_conversation: 'In Conversation',
  converted: 'Converted',
  not_interested: 'Not Interested',
};

export const OUTREACH_STATUS_COLOURS: Record<OutreachStatus, string> = {
  not_contacted: 'text-slate-500 bg-slate-50',
  outreach_sent: 'text-blue-600 bg-blue-50',
  in_conversation: 'text-purple-600 bg-purple-50',
  converted: 'text-green-600 bg-green-50',
  not_interested: 'text-red-500 bg-red-50',
};

export const VERTICAL_LABELS: Record<Vertical, string> = {
  fintech: 'Fintech',
  saas: 'SaaS',
  healthtech: 'Healthtech',
  professional_services: 'Professional Services',
  other_b2b: 'Other B2B',
};

export const COMPANY_STAGE_LABELS: Record<CompanyStage, string> = {
  pre_seed: 'Pre-Seed',
  seed: 'Seed',
  series_a: 'Series A',
  series_b: 'Series B',
  series_c: 'Series C',
  growth: 'Growth',
  enterprise: 'Enterprise',
  unknown: 'Unknown',
};

export const VELOCITY_CONFIG: Record<
  string,
  { label: string; classes: string }
> = {
  accelerating: { label: 'Accelerating', classes: 'text-green-600 bg-green-50' },
  steady: { label: 'Steady', classes: 'text-blue-600 bg-blue-50' },
  declining: { label: 'Declining', classes: 'text-orange-600 bg-orange-50' },
  new: { label: 'New', classes: 'text-slate-500 bg-slate-50' },
};

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function daysAgo(iso: string): number {
  const now = new Date();
  const then = new Date(iso);
  return Math.floor((now.getTime() - then.getTime()) / (1000 * 60 * 60 * 24));
}
