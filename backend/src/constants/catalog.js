// Derived from publicly visible Cynbit services/case-study pages (reviewed 2026-12-07).
export const SERVICES = [
  { key: 'ai-automation', name: 'AI automation', description: 'Autonomous agents, LLM automation and AI stack integration.', objectives: ['ai', 'automation'], stack: ['Python', 'LLM orchestration', 'API integrations'], weight: 10 },
  { key: 'software-development', name: 'Full-stack development', description: 'Scalable web and mobile platforms with secure backend systems.', objectives: ['product', 'modernize', 'sales', 'presence'], stack: ['React', 'Node.js', 'MongoDB/PostgreSQL'], weight: 9 },
  { key: 'cloud-infrastructure', name: 'Cloud infrastructure', description: 'AWS/Azure deployment, zero-trust security and scalable foundations.', objectives: ['cloud', 'modernize'], stack: ['AWS or Azure', 'Docker', 'CI/CD'], weight: 8 },
  { key: 'legacy-migration', name: 'Legacy migration', description: 'Modernising monoliths into agile distributed systems.', objectives: ['modernize'], stack: ['API-first architecture', 'Containerisation', 'Observability'], weight: 8 },
  { key: 'technical-seo', name: 'Technical SEO & growth', description: 'Technical optimisation, CRM automation and conversion-focused funnels.', objectives: ['sales', 'presence'], stack: ['Technical SEO', 'Analytics', 'CRM integration'], weight: 7 }
];

export const CASE_STUDIES = [
  { title: 'WizHealth', category: 'Software Development', tags: ['healthcare', 'ai', 'software'], summary: 'AI Diagnostic Triage: Enhancing Medical Efficiency.' },
  { title: 'Pragya Healths', category: 'Software Development', tags: ['healthcare', 'iot', 'software'], summary: 'IoT Remote Patient Monitoring for Rural Health.' },
  { title: 'Sofiasa', category: 'Software Development', tags: ['legacy', 'modernize', 'software'], summary: 'Modernizing Legacy ERP for the Digital Era.' },
  { title: 'EContentPrep', category: 'Software Development', tags: ['education', 'ai', 'software'], summary: 'AI-Driven Adaptive Learning Pathways for EdTech.' },
  { title: 'Cloudy Tales', category: 'Cloud Strategy', tags: ['cloud', 'software'], summary: 'Real-time Collaborative Engine for Digital Storytellers.' },
  { title: 'Urban Wardrobe', category: 'Software Development', tags: ['retail', 'sales', 'software'], summary: 'AR Virtual Try-On: Redefining the Fashion Experience.' },
  { title: 'Marketing Addict', category: 'Digital Marketing', tags: ['marketing', 'ai', 'sales'], summary: 'AI-Powered Campaign Optimization for Global Marketing.' },
  { title: 'TrendMart', category: 'Digital Marketing', tags: ['retail', 'seo', 'sales'], summary: 'Hyper-local SEO strategy for a retail chain.' },
  { title: 'CarePlus Health', category: 'Cloud Strategy', tags: ['healthcare', 'cloud'], summary: 'Migrating critical health data to the cloud.' }
];

export const OBJECTIVES = [
  { id: 'product', label: 'Build a digital product' }, { id: 'automation', label: 'Automate business operations' },
  { id: 'ai', label: 'Integrate artificial intelligence' }, { id: 'modernize', label: 'Modernize existing software' },
  { id: 'cloud', label: 'Improve cloud infrastructure' }, { id: 'sales', label: 'Increase online sales' },
  { id: 'presence', label: 'Improve digital presence' }
];
