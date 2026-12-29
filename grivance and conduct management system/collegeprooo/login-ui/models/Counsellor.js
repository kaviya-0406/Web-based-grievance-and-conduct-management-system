import mongoose from 'mongoose';

const CounsellorSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: [60, 'Name cannot be more than 60 characters.'] },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.'] },
  password: { type: String, minlength: [6, 'Password must be at least 6 characters.'] },
  hod: { type: mongoose.Schema.Types.ObjectId, ref: 'HOD', required: true },
  year: { type: String, required: true },
  dob: { type: Date, required: true },
  department: { type: String, required: true },
  gender: { type: String, required: true },
  mobileNumber: { type: String, required: true },
  isApproved: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Counsellor || mongoose.model('Counsellor', CounsellorSchema);
