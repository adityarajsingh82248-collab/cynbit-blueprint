import { CASE_STUDIES, SERVICES } from '../constants/catalog.js'; import { createBlueprint } from '../services/blueprint.service.js';
export const listServices = (_req, res) => res.json({ success: true, data: SERVICES });
export const listCaseStudies = (_req, res) => res.json({ success: true, data: CASE_STUDIES });
export const generateBlueprint = (req, res) => res.json({ success: true, data: createBlueprint(req.body) });

