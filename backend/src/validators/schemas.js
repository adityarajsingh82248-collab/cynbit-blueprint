import { z } from 'zod';
const optionalString = z.string().max(1000).optional().or(z.literal(''));
export const discoverySchema = z.object({
  industry: z.string().min(1).max(80), organizationSize: z.string().min(1).max(80), businessType: z.string().min(1).max(80),
  digitalPresence: z.string().min(1).max(80), infrastructure: z.string().max(80).optional(), objectives: z.array(z.enum(['product', 'automation', 'ai', 'modernize', 'cloud', 'sales', 'presence'])).min(1).max(7),
  requirements: z.object({ manualWorkflows: optionalString, repetitiveTasks: optionalString, integrations: optionalString, dataAvailability: optionalString, customerSupport: optionalString, applicationType: optionalString, targetUsers: optionalString, authentication: optionalString, payments: optionalString, adminCapabilities: optionalString, scalability: optionalString, migration: optionalString, deployment: optionalString }).default({}),
  budget: z.string().min(1).max(80), timeline: z.string().min(1).max(80), urgency: z.string().min(1).max(80), projectStage: z.string().min(1).max(80), technicalResources: z.string().min(1).max(80)
});
export const inquirySchema = z.object({ discovery: discoverySchema, contact: z.object({ fullName: z.string().trim().min(2).max(120), email: z.string().trim().email().max(254), company: z.string().trim().max(160).optional(), message: z.string().trim().max(2000).optional() }) });
export const loginSchema = z.object({ email: z.string().email(), password: z.string().min(8).max(200) });
export const statusSchema = z.object({ status: z.enum(['New', 'Under Review', 'Contacted', 'Qualified', 'Closed']) });

