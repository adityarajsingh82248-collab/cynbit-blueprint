import mongoose from 'mongoose'; import bcrypt from 'bcryptjs';
const schema = new mongoose.Schema({ email: { type: String, required: true, unique: true, lowercase: true }, passwordHash: { type: String, required: true } }, { timestamps: true });
schema.methods.verifyPassword = function(password) { return bcrypt.compare(password, this.passwordHash); };
export const Admin = mongoose.model('Admin', schema);
