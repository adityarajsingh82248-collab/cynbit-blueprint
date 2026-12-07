export const validate = (schema) => (req, res, next) => { const result = schema.safeParse(req.body); if (!result.success) return res.status(422).json({ success: false, error: { code: 'VALIDATION_ERROR', message: 'Please correct the highlighted fields.', details: result.error.flatten() } }); req.body = result.data; next(); };

