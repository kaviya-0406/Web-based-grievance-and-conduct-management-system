import mongoose from 'mongoose';

const StudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  registerNo: { type: String, unique: true }, // Added register number, no longer required for existing data compatibility
  year: { type: String, required: true },
  dob: { type: Date, required: true },
  department: { type: String, required: true },
  gender: { type: String, required: true },
  classAdvisor: { type: mongoose.Schema.Types.ObjectId, ref: 'ClassAdvisor', required: true }, // Changed to ObjectId with ref
  email: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  password: { type: String, required: false, minlength: 6 }, // Password is no longer required upon initial registration
  isApproved: { type: Boolean, default: false }, // New field for approval status
});

export default mongoose.models.Student || mongoose.model('Student', StudentSchema);
