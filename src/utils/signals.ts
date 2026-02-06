import type { SignalDefinition } from '../types';

export const SIGNAL_DEFINITIONS: SignalDefinition[] = [
  // Tier 1: Direct Engagement With My Content
  {
    key: 'commented_substantive',
    tier: 'tier1',
    label: 'Substantive comment on post',
    description: 'Left a thoughtful, detailed comment on your content',
    basePoints: 10,
  },
  {
    key: 'commented_generic',
    tier: 'tier1',
    label: 'Generic comment on post',
    description: 'Left a brief comment (e.g. "great post", "interesting")',
    basePoints: 4,
  },
  {
    key: 'shared_with_commentary',
    tier: 'tier1',
    label: 'Shared content with commentary',
    description: 'Reposted your content with their own take or insight',
    basePoints: 12,
  },
  {
    key: 'shared_without_commentary',
    tier: 'tier1',
    label: 'Shared content without commentary',
    description: 'Reposted your content without additional commentary',
    basePoints: 7,
  },
  {
    key: 'liked_multiple',
    tier: 'tier1',
    label: 'Liked multiple posts',
    description: 'Pattern of repeated likes across your content',
    basePoints: 6,
  },
  {
    key: 'liked_single',
    tier: 'tier1',
    label: 'Liked a single post',
    description: 'One-off like on a post',
    basePoints: 2,
  },
  {
    key: 'responded_poll',
    tier: 'tier1',
    label: 'Responded to poll/question',
    description: 'Engaged with a poll or direct question in your content',
    basePoints: 6,
  },
  {
    key: 'engaged_podcast',
    tier: 'tier1',
    label: 'Engaged with podcast content',
    description: 'Liked, commented, or shared podcast episodes or clips',
    basePoints: 9,
  },
  {
    key: 'connection_request_from_content',
    tier: 'tier1',
    label: 'Connection request after content',
    description: 'Sent a connection request after seeing your content',
    basePoints: 8,
  },
  {
    key: 'dm_from_post',
    tier: 'tier1',
    label: 'DM in response to post',
    description: 'Sent a direct message referencing your content',
    basePoints: 15,
  },

  // Tier 2: Content They Publish
  {
    key: 'posts_paid_media_challenges',
    tier: 'tier2',
    label: 'Posts about paid media challenges',
    description: 'Budget allocation, scaling spend, channel mix, attribution',
    basePoints: 8,
  },
  {
    key: 'posts_demand_gen',
    tier: 'tier2',
    label: 'Posts about demand gen/pipeline',
    description: 'Lead quality, MQL/SQL conversion, CAC concerns',
    basePoints: 8,
  },
  {
    key: 'posts_fintech_marketing',
    tier: 'tier2',
    label: 'Posts about fintech marketing challenges',
    description: 'Compliance in ads, regulated content, long sales cycles',
    basePoints: 10,
  },
  {
    key: 'posts_funding_round',
    tier: 'tier2',
    label: 'Celebrating a funding round',
    description: 'Series A/B/C announcement — budget unlocked',
    basePoints: 9,
  },
  {
    key: 'posts_hiring_marketing',
    tier: 'tier2',
    label: 'Hiring marketing roles',
    description: 'Signals they\'re scaling and may need agency support',
    basePoints: 7,
  },
  {
    key: 'posts_martech_agency',
    tier: 'tier2',
    label: 'Posts about martech/agency relationships',
    description: 'Evaluating tools or partners',
    basePoints: 8,
  },
  {
    key: 'posts_agency_frustration',
    tier: 'tier2',
    label: 'Frustration with current agency/results',
    description: 'Expressing dissatisfaction with marketing outcomes',
    basePoints: 12,
  },
  {
    key: 'posts_growth_pressure',
    tier: 'tier2',
    label: 'Growth targets/board pressure',
    description: 'Posts about pipeline pressure or growth targets',
    basePoints: 7,
  },

  // Tier 3: Interaction History & Relationship
  {
    key: 'first_degree_connection',
    tier: 'tier3',
    label: 'Already connected (1st degree)',
    description: 'Existing first-degree connection',
    basePoints: 5,
  },
  {
    key: 'profile_views_multiple',
    tier: 'tier3',
    label: 'Viewed profile multiple times',
    description: 'Multiple profile views indicate sustained interest',
    basePoints: 8,
  },
  {
    key: 'profile_view_single',
    tier: 'tier3',
    label: 'Viewed profile once',
    description: 'Single profile view',
    basePoints: 3,
  },
  {
    key: 'mutual_connections',
    tier: 'tier3',
    label: 'Mutual connections in fintech/marketing',
    description: 'Shared connections in relevant industries',
    basePoints: 4,
  },
  {
    key: 'attended_event',
    tier: 'tier3',
    label: 'Attended webinar/event',
    description: 'Attended a webinar or event you spoke at or hosted',
    basePoints: 9,
  },
  {
    key: 'previous_dms',
    tier: 'tier3',
    label: 'Previous DM exchange',
    description: 'Have exchanged DMs before, even briefly',
    basePoints: 7,
  },
  {
    key: 'follows_not_connected',
    tier: 'tier3',
    label: 'Follows but not connected',
    description: 'They follow you but haven\'t sent a connection request',
    basePoints: 4,
  },
  {
    key: 'tagged_in_conversation',
    tier: 'tier3',
    label: 'Tagged in conversations with you',
    description: 'Been tagged in threads or conversations involving you',
    basePoints: 6,
  },

  // Tier 4: ICP Fit Signals
  {
    key: 'title_match_exact',
    tier: 'tier4',
    label: 'Exact title match (CMO/VP/Head)',
    description: 'CMO, VP Marketing, Head of Growth, Head of Demand Gen, Marketing Director',
    basePoints: 10,
  },
  {
    key: 'title_match_adjacent',
    tier: 'tier4',
    label: 'Adjacent title match',
    description: 'Director of Marketing, Growth Manager, or similar adjacent roles',
    basePoints: 5,
  },
  {
    key: 'vertical_fintech',
    tier: 'tier4',
    label: 'Fintech/financial services vertical',
    description: 'Company operates in fintech or financial services',
    basePoints: 10,
  },
  {
    key: 'vertical_other_b2b',
    tier: 'tier4',
    label: 'Other B2B vertical',
    description: 'SaaS, healthtech, professional services, or other B2B',
    basePoints: 5,
  },
  {
    key: 'company_stage_match',
    tier: 'tier4',
    label: 'Company stage match (Series A-C)',
    description: 'Series A-C or growth-stage with visible traction',
    basePoints: 8,
  },
  {
    key: 'company_size_match',
    tier: 'tier4',
    label: 'Company size sweet spot (50-500)',
    description: '50-500 employees — ideal for agency engagement',
    basePoints: 6,
  },
  {
    key: 'geography_uk',
    tier: 'tier4',
    label: 'UK-based or UK-operating',
    description: 'Preferred geography for engagement',
    basePoints: 4,
  },
  {
    key: 'geography_international',
    tier: 'tier4',
    label: 'International (non-UK)',
    description: 'International fintech — still relevant',
    basePoints: 2,
  },
  {
    key: 'active_paid_spend',
    tier: 'tier4',
    label: 'Active paid media spend signals',
    description: 'Running LinkedIn/Google ads, job posts for paid roles',
    basePoints: 7,
  },
];

export function getSignalsByTier(tier: string): SignalDefinition[] {
  return SIGNAL_DEFINITIONS.filter((s) => s.tier === tier);
}

export function getSignalDefinition(key: string): SignalDefinition | undefined {
  return SIGNAL_DEFINITIONS.find((s) => s.key === key);
}

export const TIER_LABELS: Record<string, string> = {
  tier1: 'Direct Engagement',
  tier2: 'Content Signals',
  tier3: 'Relationship Signals',
  tier4: 'ICP Fit',
};

export const TIER_DESCRIPTIONS: Record<string, string> = {
  tier1: 'Direct engagement with your content — highest intent signals',
  tier2: 'Content they publish that signals relevant needs',
  tier3: 'Interaction history and relationship indicators',
  tier4: 'Firmographic and role-based fit signals',
};
