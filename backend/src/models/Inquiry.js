import mongoose from 'mongoose';
const inquirySchema = new mongoose.Schema({
  referenceId: { type: String, unique: true, index: true, required: true },
  contact: { fullName: { type: String, required: true }, email: { type: String, required: true, lowercase: true }, company: String, message: String },
  discovery: { type: mongoose.Schema.Types.Mixed, required: true }, blueprint: { type: mongoose.Schema.Types.Mixed, required: true },
  fingerprint: { type: String, unique: true, index: true, required: true },
  status: { type: String, enum: ['New', 'Under Review', 'Contacted', 'Qualified', 'Closed'], default: 'New', index: true }
}, { timestamps: true });
export const Inquiry = mongoose.model('Inquiry', inquirySchema);
