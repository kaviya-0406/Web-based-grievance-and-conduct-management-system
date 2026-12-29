import dbConnect from '../../../../../lib/dbConnect';
import Query from '../../../../../models/Query';
import mongoose from 'mongoose';

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const studentId = searchParams.get('studentId');

  // Validate if studentId is a valid MongoDB ObjectId
  if (!studentId || !mongoose.Types.ObjectId.isValid(studentId)) {
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Student ID." }), { status: 400 });
  }

  try {
    // Find only emergency queries for the specific student
    const emergencyQueries = await Query.find({ studentId: studentId, category: 'Emergency' }).sort({ date: -1 });

    return new Response(JSON.stringify({ success: true, data: emergencyQueries }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
