import jwt from 'jsonwebtoken';
export function requireAdmin(req, res, next) { const token = req.headers.authorization?.replace('Bearer ', ''); if (!token) return res.status(401).json({ success: false, error: { code: 'UNAUTHENTICATED', message: 'Authentication required.' } }); try { req.admin = jwt.verify(token, process.env.JWT_SECRET); next(); } catch { res.status(401).json({ success: false, error: { code: 'INVALID_TOKEN', message: 'Your session has expired.' } }); } }

