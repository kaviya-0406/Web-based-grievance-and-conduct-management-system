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
  classAdvisor: {
    type: String,
    required: [true, 'Please provide a class advisor.'],
  },
  mobileNumber: {
    type: String,
    required: [true, 'Please provide a mobile number.'],
  },
  password: {
    type: String,
    // password is not required at registration, but will be set upon HOD approval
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
