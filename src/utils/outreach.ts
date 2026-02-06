import type { Lead, OutreachAngle, Temperature } from '../types';

// Generate outreach angles based on lead signals and context
export function generateOutreachAngles(
  lead: Lead,
  temperature: Temperature
): OutreachAngle[] {
  const angles: OutreachAngle[] = [];
  const signalKeys = new Set(lead.signals.map((s) => s.key));
  const isFintech = lead.vertical === 'fintech';

  // Tier 1 based angles
  if (
    signalKeys.has('commented_substantive') ||
    signalKeys.has('commented_generic')
  ) {
    const commentSignal = lead.signals.find(
      (s) => s.key === 'commented_substantive' || s.key === 'commented_generic'
    );
    const topic = commentSignal?.context || 'paid media strategy';
    angles.push({
      title: 'Build on their comment',
      message: `Hey ${lead.name.split(' ')[0]}, was thinking more about ${topic} after our exchange — I pulled together a few thoughts on how ${isFintech ? 'fintech companies' : 'B2B teams'} are approaching this differently right now. Happy to share if it\'s useful.`,
      basedOn: 'Comment engagement on your content',
    });
  }

  if (signalKeys.has('shared_with_commentary')) {
    angles.push({
      title: 'Acknowledge their share and expand',
      message: `${lead.name.split(' ')[0]}, saw you shared that piece and your take really resonated — especially the point about ${lead.signals.find((s) => s.key === 'shared_with_commentary')?.context || 'getting the fundamentals right'}. I\'ve been working on something related with a ${isFintech ? 'fintech' : 'B2B'} client that might interest you.`,
      basedOn: 'Shared your content with commentary',
    });
  }

  if (signalKeys.has('engaged_podcast')) {
    angles.push({
      title: 'Podcast engagement follow-up',
      message: `${lead.name.split(' ')[0]}, noticed you caught the latest Shots of Wisdom episode — curious what you thought about ${lead.signals.find((s) => s.key === 'engaged_podcast')?.context || 'the discussion on scaling paid channels'}. ${lead.jobTitle.includes('CMO') || lead.jobTitle.includes('VP') || lead.jobTitle.includes('Head') ? 'Actually, given your perspective at ' + lead.company + ', you\'d make a brilliant guest — fancy a chat about it?' : 'Would love to hear your take.'}`,
      basedOn: 'Podcast content engagement',
    });
  }

  if (signalKeys.has('dm_from_post')) {
    angles.push({
      title: 'Continue the DM conversation',
      message: `${lead.name.split(' ')[0]}, been thinking about what you mentioned in your message${lead.signals.find((s) => s.key === 'dm_from_post')?.context ? ' re: ' + lead.signals.find((s) => s.key === 'dm_from_post')?.context : ''}. I\'ve put together a quick framework that might help — want me to send it over?`,
      basedOn: 'DM in response to your content',
    });
  }

  if (signalKeys.has('liked_multiple')) {
    angles.push({
      title: 'Acknowledge repeated engagement',
      message: `${lead.name.split(' ')[0]}, I\'ve noticed we keep crossing paths on LinkedIn — seems like we\'re thinking about a lot of the same ${isFintech ? 'fintech marketing' : 'B2B growth'} challenges. I\'ve been working on a piece about ${isFintech ? 'attribution in regulated markets' : 'scaling paid media efficiently'} that I think you\'d find useful. Happy to share a preview?`,
      basedOn: 'Multiple post likes showing sustained interest',
    });
  }

  // Tier 2 based angles
  if (signalKeys.has('posts_funding_round')) {
    angles.push({
      title: 'Post-funding growth angle',
      message: `Congrats on the raise, ${lead.name.split(' ')[0]} — exciting times at ${lead.company}. In my experience, the 3-6 months post-funding is when ${isFintech ? 'fintech' : 'B2B'} paid media either becomes a genuine growth lever or an expensive experiment. I\'ve put together a quick checklist for post-raise paid media scaling — happy to share if it\'d be useful.`,
      basedOn: 'Funding round announcement',
    });
  }

  if (signalKeys.has('posts_agency_frustration')) {
    angles.push({
      title: 'Address their agency frustration',
      message: `${lead.name.split(' ')[0]}, your recent post about agency challenges resonated — it\'s a frustration I hear a lot, ${isFintech ? 'especially in fintech where most agencies don\'t understand compliance constraints' : 'particularly when the agency doesn\'t properly understand the space'}. I\'ve written up a short framework for evaluating ${isFintech ? 'fintech-specialist' : 'B2B'} agency fit — might save you some headaches. Shall I send it across?`,
      basedOn: 'Posts expressing agency frustration',
    });
  }

  if (signalKeys.has('posts_paid_media_challenges')) {
    angles.push({
      title: 'Address their paid media challenge',
      message: `${lead.name.split(' ')[0]}, your post about ${lead.signals.find((s) => s.key === 'posts_paid_media_challenges')?.context || 'paid media challenges'} caught my eye. I\'ve been working with ${isFintech ? 'a few fintech companies' : 'several B2B teams'} tackling the exact same thing — there\'s one approach in particular that\'s been working well. Happy to share the thinking if it\'d be helpful.`,
      basedOn: 'Posts about paid media challenges',
    });
  }

  if (signalKeys.has('posts_hiring_marketing')) {
    angles.push({
      title: 'Bridge the hiring gap',
      message: `${lead.name.split(' ')[0]}, saw ${lead.company} is growing the marketing team — exciting phase. Something I often see is that ${isFintech ? 'fintech' : 'B2B'} teams benefit from running specialist paid media alongside the new hire rather than putting it all on one person\'s plate. I\'ve got a quick breakdown of how that model works in practice — interested?`,
      basedOn: 'Hiring marketing roles',
    });
  }

  if (signalKeys.has('posts_demand_gen')) {
    angles.push({
      title: 'Pipeline and demand gen angle',
      message: `${lead.name.split(' ')[0]}, your thoughts on ${lead.signals.find((s) => s.key === 'posts_demand_gen')?.context || 'demand gen challenges'} resonated. I\'ve been digging into how ${isFintech ? 'fintech companies' : 'B2B teams'} are rethinking their paid-to-pipeline attribution — there are a couple of models that are working far better than the traditional MQL approach. Happy to share what I\'m seeing.`,
      basedOn: 'Posts about demand generation challenges',
    });
  }

  if (signalKeys.has('posts_fintech_marketing') && isFintech) {
    angles.push({
      title: 'Fintech marketing specialism angle',
      message: `${lead.name.split(' ')[0]}, your post about the compliance challenges in fintech marketing is spot on — it\'s one of the reasons we specialise exclusively in this space. I\'ve put together a brief guide on running high-performing paid campaigns within FCA/regulatory constraints. Fancy a look?`,
      basedOn: 'Posts about fintech-specific marketing challenges',
    });
  }

  // Tier 3 based angles
  if (signalKeys.has('attended_event')) {
    angles.push({
      title: 'Event follow-up',
      message: `${lead.name.split(' ')[0]}, great to see you at ${lead.signals.find((s) => s.key === 'attended_event')?.context || 'the event recently'}. One of the themes that came up was ${isFintech ? 'scaling paid acquisition in fintech' : 'B2B paid media efficiency'} — I\'ve been pulling together some practical frameworks on this. Want me to share them?`,
      basedOn: 'Event attendance',
    });
  }

  if (signalKeys.has('profile_views_multiple')) {
    angles.push({
      title: 'Soft open from profile views',
      message: `${lead.name.split(' ')[0]}, looks like we\'ve been orbiting the same ${isFintech ? 'fintech marketing' : 'B2B growth'} conversations on LinkedIn. I\'ve been writing a lot about ${isFintech ? 'paid media in regulated markets' : 'scaling B2B paid channels'} — would be good to connect and swap notes.`,
      basedOn: 'Multiple profile views',
    });
  }

  // Cold but qualified — ICP-fit-only angles
  if (
    angles.length === 0 &&
    temperature === 'cold' &&
    (signalKeys.has('title_match_exact') || signalKeys.has('company_stage_match'))
  ) {
    angles.push({
      title: 'Value-led cold approach',
      message: `${lead.name.split(' ')[0]}, I\'ve been researching how ${isFintech ? 'Series A-C fintech companies' : 'growth-stage B2B companies'} are structuring their paid media as they scale — and ${lead.company} caught my attention. I\'ve put together a short benchmark report on ${isFintech ? 'fintech paid media spend patterns' : 'B2B paid media efficiency'} that might be useful given where you\'re at. Happy to share it.`,
      basedOn: 'ICP fit — role and company stage match',
    });
  }

  // Ensure at least one angle
  if (angles.length === 0) {
    angles.push({
      title: 'General value-led approach',
      message: `${lead.name.split(' ')[0]}, I\'ve been working with ${isFintech ? 'fintech companies' : 'B2B teams'} on getting more from their paid media — and based on what ${lead.company} is doing, I think there\'s a quick insight I could share that might be useful. Fancy a brief chat?`,
      basedOn: 'General ICP fit',
    });
  }

  return angles.slice(0, 3); // Max 3 angles
}
