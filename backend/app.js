// Vercel entry point. The local Node server continues to use src/server.js.
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { app } from './src/app.js';

const serverlessApp = express();
serverlessApp.use(cors({ origin: process.env.CLIENT_ORIGIN?.split(',') || true, methods: ['GET', 'POST', 'PATCH'] }));
let connectionPromise;

serverlessApp.use(async (req, res, next) => {
  const needsDatabase = req.method !== 'OPTIONS' && /^\/api\/(inquiries|admin|auth)(\/|$)/.test(req.path);
  if (!needsDatabase) return next();
  if (!process.env.MONGODB_URI) return res.status(503).json({ success: false, error: { code: 'DATABASE_UNAVAILABLE', message: 'Database is not configured.' } });
  try {
    if (mongoose.connection.readyState !== 1) {
      connectionPromise ||= mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 }).catch((error) => { connectionPromise = undefined; throw error; });
      await connectionPromise;
    }
    next();
  } catch (error) {
    console.error('Database connection failed:', error.name);
    res.status(503).json({ success: false, error: { code: 'DATABASE_UNAVAILABLE', message: 'Database is temporarily unavailable.' } });
  }
});
serverlessApp.use(app);
export default serverlessApp;
