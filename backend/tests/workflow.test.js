import { afterEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { app } from '../src/app.js';
import { Inquiry } from '../src/models/Inquiry.js';
import { createBlueprint } from '../src/services/blueprint.service.js';
import { conditionalQuestions } from '../../frontend/src/constants/discovery.js';

const discovery = { industry: 'healthcare', organizationSize: '11-50', businessType: 'b2b', digitalPresence: 'none', infrastructure: 'on-premise', objectives: ['cloud'], requirements: { migration: 'yes' }, budget: 'not-decided', timeline: 'not-decided', urgency: 'normal', projectStage: 'planning', technicalResources: 'limited' };
describe('discovery workflow', () => {
  afterEach(() => vi.restoreAllMocks());
  it('only asks relevant conditional questions', () => { const keys = conditionalQuestions(['cloud']).map(([key]) => key); expect(keys).toContain('migration'); expect(keys).not.toContain('manualWorkflows'); expect(conditionalQuestions(['ai']).map(([key]) => key)).toContain('customerSupport'); });
  it('matches cloud goals and explains infrastructure signals', () => { const result = createBlueprint(discovery); expect(result.recommendations.services[0].key).toBe('cloud-infrastructure'); expect(result.recommendations.services[0].reasons.join(' ')).toContain('infrastructure'); expect(result.indicativeTimeline).toContain('Approximately'); });
  it('rejects unauthenticated admin access', async () => { const result = await request(app).get('/api/admin/inquiries'); expect(result.status).toBe(401); });
  it('accepts valid discovery input and generates a server blueprint', async () => { const result = await request(app).post('/api/blueprints/generate').send(discovery); expect(result.status).toBe(200); expect(result.body.data.recommendations.services[0].key).toBe('cloud-infrastructure'); });
  it('rejects malformed inquiry contact data', async () => { const result = await request(app).post('/api/inquiries').send({ discovery, contact: { fullName: 'A', email: 'invalid' } }); expect(result.status).toBe(422); });
  it('returns a duplicate conflict if concurrent inserts hit the unique index', async () => { vi.spyOn(Inquiry, 'findOne').mockResolvedValue(null); vi.spyOn(Inquiry, 'create').mockRejectedValue({ code: 11000, keyPattern: { fingerprint: 1 } }); const result = await request(app).post('/api/inquiries').send({ discovery, contact: { fullName: 'Test User', email: 'test@example.com' } }); expect(result.status).toBe(409); expect(result.body.error.code).toBe('DUPLICATE_INQUIRY'); });
});
