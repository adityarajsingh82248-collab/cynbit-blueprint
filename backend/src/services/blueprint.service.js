import { assessComplexity } from './complexity.service.js';
import { recommend } from './recommendation.service.js';

export function createBlueprint(input) {
  const recommendations = recommend(input); const complexity = assessComplexity(input);
  const serviceNames = recommendations.services.map((s) => s.name);
  const timeline = complexity.level === 'High' ? 'Approximately 4–8+ months; validate scope and sequencing during discovery.' : complexity.level === 'Moderate' ? 'Approximately 2–4 months; validate scope during discovery.' : 'Approximately 1–2 months for a focused initial release; validate scope during discovery.';
  return {
    overview: `A preliminary discovery blueprint for a ${input.organizationSize || 'growing'} ${input.industry || 'business'} focused on ${input.objectives?.join(', ') || 'digital improvement'}.`,
    recommendations, complexity, suggestedStack: [...new Set(recommendations.services.flatMap((s) => s.stack))].slice(0, 6),
    phases: ['Discovery & solution framing', 'Architecture & experience design', 'Iterative implementation', 'Validation, deployment & handover'],
    indicativeTimeline: timeline,
    dependencies: ['Stakeholder availability for discovery', 'Access to relevant systems/data where applicable', 'Prioritised success criteria'],
    challenges: complexity.level === 'High' ? ['Integration boundaries', 'Data readiness', 'Scope sequencing'] : ['Scope prioritisation', 'Requirements validation'],
    planningNote: `Your preferred timeline is ${input.timeline === 'not-decided' ? 'not yet decided' : input.timeline}; budget is ${input.budget === 'not-decided' ? 'not yet decided' : input.budget}. These are planning inputs, not a price or commitment.`,
    disclaimer: 'This is an automated preliminary recommendation for this independent technical assessment prototype. It is not an official Cynbit quotation, commitment, or contract.',
    generatedFrom: { serviceNames, engine: 'deterministic-weighted-rules-v1' }
  };
}
