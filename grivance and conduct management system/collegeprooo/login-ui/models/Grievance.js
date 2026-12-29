import mongoose from 'mongoose';

const GrievanceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  counsellorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Counsellor',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please provide the student\'s name.'],
    maxlength: [50, 'Name cannot be more than 50 characters.'],
  },
  regno: {
    type: String,
    required: [true, 'Please provide the student\'s registration number.'],
    maxlength: [20, 'Registration number cannot be more than 20 characters.'],
  },
  year: {
    type: String,
    required: [true, 'Please provide the student\'s year.'],
    enum: ['1', '2', '3', '4'], // Assuming years are I, II, III, IV as strings
  },
  category: {
    type: String,
    required: [true, 'Please provide a category for the grievance.'],
    enum: ['Academics', 'Discipline', 'Attendance', 'Indisciplinary Activities', 'Other'],
  },
  activity: {
    type: String,
    required: [true, 'Please provide an activity for the grievance.'],
    maxlength: [200, 'Activity description cannot be more than 200 characters.'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description for the grievance.'],
    maxlength: [1000, 'Description cannot be more than 1000 characters.'],
  },
  documentPath: {
    type: String, // Path to the uploaded document
  },
  status: {
    type: String,
    enum: ['New', 'In Progress', 'Resolved', 'Rejected'],
    default: 'New',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Grievance = mongoose.models.Grievance || mongoose.model('Grievance', GrievanceSchema);

export default Grievance;
