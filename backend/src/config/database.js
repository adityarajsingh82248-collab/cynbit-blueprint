import mongoose from 'mongoose';
export async function connectDatabase() { if (!process.env.MONGODB_URI) { console.warn('MONGODB_URI is not set; persistence endpoints are unavailable.'); return; } await mongoose.connect(process.env.MONGODB_URI); console.log('MongoDB connected'); }

