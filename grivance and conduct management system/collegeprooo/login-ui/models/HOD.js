import mongoose from 'mongoose';

const HODSchema = new mongoose.Schema({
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
  password: {
    type: String,
    required: [true, 'Please provide a password.'],
    minlength: [6, 'Password must be at least 6 characters.'],
  },
  department: {
    type: String,
    required: [true, 'Please provide a department.'],
  },
}, { timestamps: true });

export default mongoose.models.HOD || mongoose.model('HOD', HODSchema);
