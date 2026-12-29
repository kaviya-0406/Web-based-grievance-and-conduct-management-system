import mongoose from 'mongoose';

const PrincipalSchema = new mongoose.Schema({
  name: { type: String, required: true, maxlength: [60, 'Name cannot be more than 60 characters.'] },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.'] },
  password: { type: String, required: true, minlength: [6, 'Password must be at least 6 characters.'] },
}, { timestamps: true });

export default mongoose.models.Principal || mongoose.model('Principal', PrincipalSchema);
