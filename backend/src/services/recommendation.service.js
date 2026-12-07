import { CASE_STUDIES, SERVICES } from '../constants/catalog.js';

const INDUSTRY_TAGS = { healthcare: ['healthcare'], retail: ['retail'], education: ['education'], 'professional-services': ['marketing'] };
export function recommend(input) {
  const objectives = input.objectives || [];
  const ranked = SERVICES.map((service) => {
    let score = 0; const reasons = [];
    const matches = service.objectives.filter((o) => objectives.includes(o));
    if (matches.length) { score += matches.length * service.weight; reasons.push(`Supports your goal${matches.length > 1 ? 's' : ''}: ${matches.join(', ')}.`); }
    if (service.key === 'ai-automation' && input.requirements?.manualWorkflows) { score += 5; reasons.push('Manual workflows indicate an automation opportunity.'); }
    if (service.key === 'software-development' && input.requirements?.applicationType) { score += 5; reasons.push('An application requirement needs a product delivery foundation.'); }
    if (service.key === 'cloud-infrastructure' && ['on-premise', 'mixed'].includes(input.infrastructure)) { score += 4; reasons.push('Current infrastructure suggests a cloud assessment.'); }
    if (service.key === 'technical-seo' && (input.digitalPresence === 'website' || input.digitalPresence === 'ecommerce')) { score += 3; reasons.push('An existing web presence can benefit from measurable technical optimisation.'); }
    return { ...service, score, reasons: reasons.length ? reasons : ['A complementary capability for the proposed roadmap.'] };
  }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).slice(0, 3);
  const tags = [...(INDUSTRY_TAGS[input.industry] || []), ...objectives, input.infrastructure].filter(Boolean);
  const caseStudies = CASE_STUDIES.map((study) => ({ ...study, matchScore: study.tags.filter((tag) => tags.includes(tag)).length }))
    .filter((study) => study.matchScore > 0).sort((a, b) => b.matchScore - a.matchScore).slice(0, 3);
  return { services: ranked, caseStudies };
}
