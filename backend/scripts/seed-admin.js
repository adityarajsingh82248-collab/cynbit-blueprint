import 'dotenv/config'; import bcrypt from 'bcryptjs'; import { connectDatabase } from '../src/config/database.js'; import { Admin } from '../src/models/Admin.js';
if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD first.'); await connectDatabase(); const passwordHash = await bcrypt.hash(process.env.ADMIN_PASSWORD, 12); await Admin.findOneAndUpdate({ email: process.env.ADMIN_EMAIL.toLowerCase() }, { passwordHash }, { upsert: true, new: true }); console.log('Administrator initialized.'); process.exit();

