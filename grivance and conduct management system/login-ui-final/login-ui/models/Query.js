import mongoose from 'mongoose';

const QuerySchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  category: { type: String, required: true, enum: ['Academic', 'Personal', 'Emergency'] },
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, required: true, enum: ['Pending', 'Resolved', 'In Progress'], default: 'Pending' },
  date: { type: Date, default: Date.now },
  emergencyRecipient: { type: [String] }, // New field for emergency queries, array of strings
});

export default mongoose.models.Query || mongoose.model('Query', QuerySchema);
