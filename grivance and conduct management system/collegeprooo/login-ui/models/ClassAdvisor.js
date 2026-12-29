import mongoose from 'mongoose';

const ClassAdvisorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name.'],
    maxlength: [60, 'Name cannot be more than 60 characters.'],
  },
  email: {
    type: String,
    required: [true, 'Please provide an email.'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.'],
  },
  dob: {
    type: Date,
    required: [true, 'Please provide a date of birth.'],
  },
  gender: {
    type: String,
    required: [true, 'Please provide a gender.'],
  },
  year: {
    type: String,
    required: [true, 'Please provide a year.'],
  },
  section: {
    type: String,
    required: [true, 'Please provide a section/class.'],
    maxlength: [20, 'Section cannot be more than 20 characters.'],
  },
  mobileNumber: {
    type: String,
    required: [true, 'Please provide a mobile number.'],
  },
  password: {
    type: String,
    minlength: [6, 'Password must be at least 6 characters.'],
  },
  department: {
    type: String,
    required: [true, 'Please provide a department.'],
    maxlength: [60, 'Department cannot be more than 60 characters.'],
  },
  isApprovedByHOD: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

export default mongoose.models.ClassAdvisor || mongoose.model('ClassAdvisor', ClassAdvisorSchema);
