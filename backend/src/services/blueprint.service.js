import { assessComplexity } from './complexity.service.js';
import { recommend } from './recommendation.service.js';

export function createBlueprint(input) {
  const recommendations = recommend(input); const complexity = assessComplexity(input);
  const serviceNames = recommendations.services.map((s) => s.name);
  const timeline = input.timeline === 'not-decided' ? 'To be confirmed during discovery' : input.timeline || 'To be confirmed during discovery';
  return {
    overview: `A preliminary discovery blueprint for a ${input.organizationSize || 'growing'} ${input.industry || 'business'} focused on ${input.objectives?.join(', ') || 'digital improvement'}.`,
    recommendations, complexity, suggestedStack: [...new Set(recommendations.services.flatMap((s) => s.stack))].slice(0, 6),
    phases: ['Discovery & solution framing', 'Architecture & experience design', 'Iterative implementation', 'Validation, deployment & handover'],
    indicativeTimeline: timeline,
    dependencies: ['Stakeholder availability for discovery', 'Access to relevant systems/data where applicable', 'Prioritised success criteria'],
    challenges: complexity.level === 'High' ? ['Integration boundaries', 'Data readiness', 'Scope sequencing'] : ['Scope prioritisation', 'Requirements validation'],
    disclaimer: 'This is an automated preliminary recommendation for this independent technical assessment prototype. It is not an official Cynbit quotation, commitment, or contract.',
    generatedFrom: { serviceNames, engine: 'deterministic-weighted-rules-v1' }
  };
}
