import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: [60, 'Name cannot be more than 60 characters.'] },
  registerNo: { type: String, unique: true, trim: true },
  year: { type: String, required: true },
  dob: { type: Date, required: true },
  department: { type: String, required: true },
  gender: { type: String, required: true },
  classAdvisor: { type: mongoose.Schema.Types.ObjectId, ref: 'ClassAdvisor', required: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.'] },
  mobileNumber: { type: String, required: true },
  password: { type: String, minlength: [6, 'Password must be at least 6 characters.'] },
  isApproved: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.models.Student || mongoose.model('Student', StudentSchema);
