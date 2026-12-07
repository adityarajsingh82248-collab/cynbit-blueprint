export function assessComplexity(input) {
  let score = 1;
  const objectives = input.objectives || [];
  score += Math.min(objectives.length, 4);
  if (objectives.includes('ai')) score += 1;
  if (objectives.includes('cloud') || objectives.includes('modernize')) score += 1;
  if (input.timeline === 'under-1-month') score += 1;
  if (input.requirements?.integrations === '3+') score += 1;
  const level = score >= 7 ? 'High' : score >= 4 ? 'Moderate' : 'Focused';
  return { level, score, rationale: level === 'High' ? 'Multiple workstreams, integrations, or a compressed timeframe require staged validation.' : level === 'Moderate' ? 'The scope benefits from an iterative discovery and delivery plan.' : 'The stated scope appears suited to a focused initial release.' };
}
