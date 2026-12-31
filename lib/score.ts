// Port of app/src/Score.php. Same inputs must give the same score and reasons.
// Rule-based heuristic, not a forecast.

export type Category = 'd2c' | 'b2b' | 'other';
export type Objective = 'sales' | 'traffic' | 'leads';

export type Inputs = {
  category: Category;
  objective: Objective;
  roas: number;
  cpl: number | null;
  ctr: number | null;
  frequency: number | null;
  budgetChange: number | null;
  campaigns: number;
  alwaysOn: number | null;
  testing: number | null;
  leadMagnet: number | null;
  tracking: boolean;
  qualifiedRate: number | null; // not collected by the form yet, so always null
};

export type PillarKey = 'efficiency' | 'creative' | 'budget' | 'funnel' | 'stability' | 'lead';

export type Pillar = { key: PillarKey; label: string; weight: number; score: number; reasons: string[] };

export type Fix = { pillar: string; title: string; action: string; score: number | null };

export type BudgetRow = { label: string; current: number; target: number; diff: number; status: 'On target' | 'Watch' | 'Adjust' };

export type Result = {
  score: number;
  band: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Critical';
  capped: boolean;
  pillars: Pillar[];
  fixes: Fix[];
  channel: { platform: 'Meta' | 'Google'; headline: string; reasons: string[]; recheck: string };
  budget: BudgetRow[] | null;
};

export const WEIGHTS: Record<PillarKey, number> = {
  efficiency: 0.25,
  creative: 0.2,
  budget: 0.2,
  funnel: 0.15,
  stability: 0.1,
  lead: 0.1,
};

const LABELS: Record<PillarKey, string> = {
  efficiency: 'Efficiency',
  creative: 'Creative health',
  budget: 'Budget structure',
  funnel: 'Funnel and tracking',
  stability: 'Scale stability',
  lead: 'Lead quality',
};

export const REF = { cplHigh: 350, cplPause: 450, roasFloor: 2.0 };
export const BUDGET_TARGETS = { alwaysOn: 50, testing: 30, leadMagnet: 20 };

const rupees = (v: number) => '₹' + Math.round(v).toLocaleString('en-IN');

export function band(score: number): Result['band'] {
  if (score >= 800) return 'Excellent';
  if (score >= 700) return 'Good';
  if (score >= 600) return 'Fair';
  if (score >= 450) return 'Poor';
  return 'Critical';
}

function efficiency(i: Inputs): Omit<Pillar, 'key' | 'label' | 'weight'> {
  const roas = i.roas;
  const reasons: string[] = [];
  const roasScore = roas >= 4 ? 100 : roas >= 3 ? 90 : roas >= 2 ? 75 : roas >= 1.5 ? 55 : roas >= 1 ? 35 : 10;
  reasons.push(`ROAS is ${roas.toFixed(2)}x, ${roas >= REF.roasFloor ? 'at or above' : 'below'} the 2x floor.`);
  if (i.cpl === null) {
    reasons.push('Cost per purchase was not entered, so only ROAS was scored.');
    return { score: roasScore, reasons };
  }
  const cpl = i.cpl;
  let cplScore: number;
  if (cpl <= REF.cplHigh) {
    cplScore = 100;
    reasons.push(`Cost per purchase is ${rupees(cpl)}, within the ${rupees(REF.cplHigh)} target line.`);
  } else if (cpl <= REF.cplPause) {
    cplScore = 60;
    reasons.push(`Cost per purchase is ${rupees(cpl)}, above the ${rupees(REF.cplHigh)} target but under the ${rupees(REF.cplPause)} pause line.`);
  } else {
    cplScore = 25;
    reasons.push(`Cost per purchase is ${rupees(cpl)}, above the ${rupees(REF.cplPause)} pause line.`);
  }
  return { score: Math.round((roasScore + cplScore) / 2), reasons };
}

function creative(i: Inputs): Omit<Pillar, 'key' | 'label' | 'weight'> {
  const reasons: string[] = [];
  let ctrScore: number;
  if (i.ctr === null) {
    ctrScore = 60;
    reasons.push('Link CTR was not entered, so a neutral score was used.');
  } else {
    const c = i.ctr;
    ctrScore = c >= 2 ? 90 : c >= 1 ? 75 : c >= 0.5 ? 55 : 30;
    reasons.push(`Link CTR is ${c.toFixed(2)}%.`);
  }
  if (i.frequency === null) return { score: ctrScore, reasons };
  const f = i.frequency;
  const freqScore = f <= 2 ? 100 : f <= 3 ? 75 : f <= 4 ? 45 : 20;
  reasons.push(
    f > 3
      ? `Frequency is ${f.toFixed(1)}, so the same people are seeing the ads too often. Refresh the creative.`
      : `Frequency is ${f.toFixed(1)}, inside the healthy range.`,
  );
  return { score: Math.round((ctrScore + freqScore) / 2), reasons };
}

function campaignCountScore(n: number) {
  return n >= 3 ? 75 : n === 2 ? 60 : 45;
}

function budget(i: Inputs): Omit<Pillar, 'key' | 'label' | 'weight'> {
  if (i.category === 'd2c') {
    const s = campaignCountScore(i.campaigns);
    return { score: s, reasons: [`The D2C split is shown for information. Scored on campaign count (${i.campaigns}) until targets are set.`] };
  }
  const given = i.alwaysOn !== null || i.testing !== null || i.leadMagnet !== null;
  if (!given) {
    return { score: campaignCountScore(i.campaigns), reasons: [`The budget split was not entered. Scored on campaign count (${i.campaigns}).`] };
  }
  const a = i.alwaysOn ?? 0;
  const b = i.testing ?? 0;
  const c = i.leadMagnet ?? 0;
  const sum = a + b + c;
  const dev = Math.abs(a - BUDGET_TARGETS.alwaysOn) + Math.abs(b - BUDGET_TARGETS.testing) + Math.abs(c - BUDGET_TARGETS.leadMagnet);
  let score = dev <= 10 ? 100 : dev <= 20 ? 70 : 40;
  const reasons = [`Split is ${a}% always-on, ${b}% testing and ${c}% lead magnet. Target is ${BUDGET_TARGETS.alwaysOn} / ${BUDGET_TARGETS.testing} / ${BUDGET_TARGETS.leadMagnet}.`];
  if (Math.abs(sum - 100) > 2) {
    score = Math.min(score, 50);
    reasons.push(`The split adds to ${sum}%, not 100%.`);
  }
  return { score, reasons };
}

function funnel(i: Inputs): Omit<Pillar, 'key' | 'label' | 'weight'> {
  return i.tracking
    ? { score: 90, reasons: ['Conversion tracking is set up.'] }
    : { score: 30, reasons: ['No conversion tracking reported. The score is capped at 500 until it is set up.'] };
}

function stability(i: Inputs): Omit<Pillar, 'key' | 'label' | 'weight'> {
  if (i.budgetChange === null) return { score: 70, reasons: ['Budget change was not entered, so a neutral score was used.'] };
  const change = i.budgetChange;
  if (change > 30) {
    const score = i.roas < 2 ? 35 : 75;
    return { score, reasons: [`Budget rose by ${change}% recently. ROAS is ${i.roas < 2 ? 'below' : 'at or above'} 2x after that change.`] };
  }
  return { score: 90, reasons: [`Budget changed by ${change}%, a gradual move.`] };
}

function lead(i: Inputs): Omit<Pillar, 'key' | 'label' | 'weight'> {
  if (i.qualifiedRate === null) return { score: 60, reasons: ['Qualified-lead rate was not entered, so a neutral score was used.'] };
  const q = i.qualifiedRate;
  if (q >= 40) return { score: 90, reasons: [`${q}% of leads qualify, a strong rate.`] };
  if (q >= 20) return { score: 65, reasons: [`${q}% of leads qualify, a moderate rate.`] };
  return { score: 40, reasons: [`Only ${q}% of leads qualify. Tighten the lead form or the targeting.`] };
}

const FIX_BANK: Record<PillarKey, [string, string]> = {
  efficiency: ['Fix the offer before adding budget', 'Rebuild the weakest campaign around one clear offer. Aim for ROAS above 2x and cost per purchase under ₹350 before you scale.'],
  creative: ['Refresh tired creative', 'Replace ads with frequency above 3 and test three new hooks this week. Give each new ad about ₹3,000 before you judge it.'],
  budget: ['Rebalance the budget split', 'Move spend toward the always-on lead campaign until the split sits near 50% always-on, 30% testing and 20% lead magnet.'],
  funnel: ['Turn on conversion tracking', 'Install the Meta Pixel and Conversions API, and set GA4 events for form submit and purchase. Without tracking the score cannot go above 500.'],
  stability: ['Scale in steps', 'Raise budget by about 20% every 3 days instead of in one jump. Large one-time increases make results harder to read.'],
  lead: ['Send quality signals back', 'Mark leads as qualified in your CRM and send those events back to Meta, so the platform learns to find better leads.'],
};

function fixes(pillars: Pillar[]): Fix[] {
  const sorted = [...pillars].sort((a, b) => a.score - b.score);
  const out: Fix[] = [];
  for (const p of sorted) {
    if (p.score >= 80 || out.length >= 3) break;
    const [title, action] = FIX_BANK[p.key];
    out.push({ pillar: p.label, title, action, score: p.score });
  }
  if (out.length === 0) {
    out.push({ pillar: 'Overall', title: 'Keep the current structure', action: 'No pillar scored below 80. Keep scaling in steps and check the score again in two weeks.', score: null });
  }
  return out;
}

function channel(i: Inputs): Result['channel'] {
  const fatigue = i.frequency !== null && i.frequency > 3;
  if (i.objective === 'sales' && i.category === 'd2c' && i.roas >= 2) {
    return {
      platform: 'Google',
      headline: 'Test Google Shopping or Search alongside Meta',
      reasons: [
        'A sales goal on an ecommerce account with ROAS at or above 2x suggests buyers already search for the product.',
        'Keep Meta running while the Google test runs.',
      ],
      recheck: 'Recheck in 30 days.',
    };
  }
  if (fatigue && i.roas < 2) {
    return {
      platform: 'Google',
      headline: 'Test Google Search for the next 30 days',
      reasons: [
        'Meta frequency is above 3 and ROAS is below 2x, so the current audience is saturating.',
        'Search reaches people who are already looking, which spreads the risk.',
      ],
      recheck: 'Recheck in 30 days.',
    };
  }
  return {
    platform: 'Meta',
    headline: 'Stay on Meta and fix creative and tracking first',
    reasons: [
      `Meta is a good base for a ${i.category.replace('_', ' ')} account with a ${i.objective} goal.`,
      'The biggest gains here come from creative refresh and conversion tracking, not from a new platform.',
    ],
    recheck: 'Recheck in 30 days.',
  };
}

function budgetRows(i: Inputs): BudgetRow[] | null {
  const given = i.alwaysOn !== null || i.testing !== null || i.leadMagnet !== null;
  if (!given) return null;
  const items: [string, number | null, number][] = [
    ['Always-on lead campaign', i.alwaysOn, BUDGET_TARGETS.alwaysOn],
    ['Creative testing', i.testing, BUDGET_TARGETS.testing],
    ['Lead magnet', i.leadMagnet, BUDGET_TARGETS.leadMagnet],
  ];
  return items.map(([label, value, target]) => {
    const current = value ?? 0;
    const diff = Math.round((current - target) * 10) / 10;
    const status = Math.abs(diff) <= 5 ? 'On target' : Math.abs(diff) <= 10 ? 'Watch' : 'Adjust';
    return { label, current, target, diff, status };
  });
}

export function evaluate(i: Inputs): Result {
  const built = [
    { key: 'efficiency' as const, ...efficiency(i) },
    { key: 'creative' as const, ...creative(i) },
    { key: 'budget' as const, ...budget(i) },
    { key: 'funnel' as const, ...funnel(i) },
    { key: 'stability' as const, ...stability(i) },
    { key: 'lead' as const, ...lead(i) },
  ];
  const pillars: Pillar[] = built.map((p) => ({
    key: p.key,
    label: LABELS[p.key],
    weight: Math.round(WEIGHTS[p.key] * 100),
    score: p.score,
    reasons: p.reasons,
  }));
  const weighted = pillars.reduce((sum, p) => sum + p.score * WEIGHTS[p.key], 0);
  let score = Math.round(300 + (weighted / 100) * 600);
  let capped = false;
  if (!i.tracking && score > 500) {
    score = 500;
    capped = true;
  }
  return { score, band: band(score), capped, pillars, fixes: fixes(pillars), channel: channel(i), budget: budgetRows(i) };
}
