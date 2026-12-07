export const STEPS = ['Business context', 'Objectives', 'Requirements', 'Budget & timing', 'Your blueprint', 'Submit inquiry'];
export const options = {
  industries: [['healthcare', 'Healthcare'], ['retail', 'Retail & eCommerce'], ['education', 'Education'], ['real-estate', 'Real estate'], ['professional-services', 'Professional services'], ['other', 'Other']],
  sizes: [['solo', 'Solo / early-stage'], ['2-10', '2–10 people'], ['11-50', '11–50 people'], ['51-200', '51–200 people'], ['200+', '200+ people']],
  presence: [['none', 'No current digital presence'], ['website', 'Website'], ['ecommerce', 'eCommerce store'], ['app', 'Web or mobile app'], ['multiple', 'Multiple systems']],
  objectives: [['product', 'Build a digital product'], ['automation', 'Automate business operations'], ['ai', 'Integrate artificial intelligence'], ['modernize', 'Modernize existing software'], ['cloud', 'Improve cloud infrastructure'], ['sales', 'Increase online sales'], ['presence', 'Improve digital presence']]
};
export const conditionalQuestions = (objectives) => [
  ...(objectives.includes('ai') || objectives.includes('automation') ? [['manualWorkflows', 'Which manual workflows consume the most time?'], ['repetitiveTasks', 'What repetitive tasks should improve first?'], ['integrations', 'Which existing tools need to connect?'], ['dataAvailability', 'What relevant data is available?'], ['customerSupport', 'Are there customer support workflows to improve?']] : []),
  ...(objectives.includes('product') ? [['applicationType', 'What are you planning to build?'], ['targetUsers', 'Who are the primary users?'], ['authentication', 'Do users need secure sign-in?'], ['payments', 'Will you need online payments?'], ['adminCapabilities', 'What should administrators be able to manage?'], ...(!objectives.includes('ai') && !objectives.includes('automation') ? [['integrations', 'Which existing tools need to connect?']] : [])] : []),
  ...(objectives.includes('cloud') || objectives.includes('modernize') ? [['scalability', 'What level of growth or reliability do you expect?'], ['migration', 'Is a migration from an existing system needed?'], ['deployment', 'Are there deployment or availability requirements?']] : [])
];

