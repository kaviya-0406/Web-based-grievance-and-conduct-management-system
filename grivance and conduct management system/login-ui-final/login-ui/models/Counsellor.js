import mongoose from 'mongoose';

const CounsellorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Will be generated upon approval
  hod: { type: String, required: true },
  year: { type: String, required: true },
  dob: { type: Date, required: true },
  department: { type: String, required: true },
  gender: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  isApproved: { type: Boolean, default: false }, // New field for approval status
});

export default mongoose.models.Counsellor || mongoose.model('Counsellor', CounsellorSchema);
