import type { Lead, ScoredLead, Signal, Temperature } from '../types';
import { generateOutreachAngles } from './outreach';

const TIER_WEIGHTS: Record<string, number> = {
  tier1: 0.4,
  tier2: 0.25,
  tier3: 0.15,
  tier4: 0.2,
};

const FINTECH_MULTIPLIER = 1.5;

// Signal decay: reduce value based on age
function getDecayMultiplier(dateRecorded: string): number {
  const now = new Date();
  const recorded = new Date(dateRecorded);
  const daysDiff = Math.floor(
    (now.getTime() - recorded.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysDiff <= 7) return 1.0; // This week: full value
  if (daysDiff <= 14) return 0.9; // Last week: 90%
  if (daysDiff <= 30) return 0.75; // This month: 75%
  if (daysDiff <= 60) return 0.5; // Last 2 months: 50%
  if (daysDiff <= 90) return 0.3; // Last 3 months: 30%
  return 0.15; // Older than 3 months: 15%
}

function calculateTierScore(signals: Signal[], tier: string): number {
  return signals
    .filter((s) => s.tier === tier)
    .reduce((sum, s) => {
      const decay = getDecayMultiplier(s.dateRecorded);
      return sum + s.basePoints * s.count * decay;
    }, 0);
}

// Detect engagement velocity by looking at signal frequency over time
function detectVelocity(
  signals: Signal[]
): 'accelerating' | 'steady' | 'declining' | 'new' {
  const tier1And2 = signals.filter(
    (s) => s.tier === 'tier1' || s.tier === 'tier2'
  );
  if (tier1And2.length === 0) return 'new';

  const now = new Date();
  const lastWeek = tier1And2.filter((s) => {
    const d = new Date(s.dateRecorded);
    return (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24) <= 7;
  });
  const previousWeek = tier1And2.filter((s) => {
    const d = new Date(s.dateRecorded);
    const days = (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24);
    return days > 7 && days <= 14;
  });
  const olderSignals = tier1And2.filter((s) => {
    const d = new Date(s.dateRecorded);
    return (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24) > 14;
  });

  const lastWeekCount = lastWeek.reduce((s, sig) => s + sig.count, 0);
  const prevWeekCount = previousWeek.reduce((s, sig) => s + sig.count, 0);

  if (lastWeekCount >= 3 && lastWeekCount > prevWeekCount) return 'accelerating';
  if (olderSignals.length > 0 && lastWeekCount === 0 && prevWeekCount === 0)
    return 'declining';
  return 'steady';
}

function getTemperature(score: number): Temperature {
  if (score >= 80) return 'hot';
  if (score >= 50) return 'warm';
  if (score >= 25) return 'interested';
  return 'cold';
}

export function scoreLead(lead: Lead): ScoredLead {
  const tier1Score = calculateTierScore(lead.signals, 'tier1');
  const tier2Score = calculateTierScore(lead.signals, 'tier2');
  const tier3Score = calculateTierScore(lead.signals, 'tier3');
  const tier4Score = calculateTierScore(lead.signals, 'tier4');

  const rawWeighted =
    tier1Score * TIER_WEIGHTS.tier1 +
    tier2Score * TIER_WEIGHTS.tier2 +
    tier3Score * TIER_WEIGHTS.tier3 +
    tier4Score * TIER_WEIGHTS.tier4;

  const totalRaw = tier1Score + tier2Score + tier3Score + tier4Score;

  const isFintech = lead.vertical === 'fintech';
  const finalScore = isFintech
    ? Math.min(rawWeighted * FINTECH_MULTIPLIER, 100)
    : Math.min(rawWeighted, 100);

  const velocity = detectVelocity(lead.signals);
  const temperature = getTemperature(finalScore);

  const outreachAngles = generateOutreachAngles(lead, temperature);

  return {
    ...lead,
    totalScore: Math.round(totalRaw * 10) / 10,
    tier1Score: Math.round(tier1Score * 10) / 10,
    tier2Score: Math.round(tier2Score * 10) / 10,
    tier3Score: Math.round(tier3Score * 10) / 10,
    tier4Score: Math.round(tier4Score * 10) / 10,
    weightedScore: Math.round(finalScore * 10) / 10,
    fintechMultiplied: isFintech,
    temperature,
    engagementVelocity: velocity,
    outreachAngles,
  };
}

export function scoreAndRankLeads(leads: Lead[]): ScoredLead[] {
  return leads.map(scoreLead).sort((a, b) => b.weightedScore - a.weightedScore);
}
