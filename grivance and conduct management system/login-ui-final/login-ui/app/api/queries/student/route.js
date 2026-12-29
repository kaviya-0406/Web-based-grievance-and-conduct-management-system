import dbConnect from '@/lib/dbConnect';
import Query from '@/models/Query';
import Student from '@/models/Student'; // Import Student model for population
import mongoose from 'mongoose';

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const studentId = searchParams.get('studentId');

  console.log(`[API] Received studentId: ${studentId}`); // Log received studentId

  // Validate if studentId is a valid MongoDB ObjectId
  if (!studentId || !mongoose.Types.ObjectId.isValid(studentId)) {
    console.log(`[API] Invalid or missing Student ID: ${studentId}`); // Log invalid ID
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Student ID." }), { status: 400 });
  }

  try {
    const queries = await Query.find({ studentId: studentId })
                               .populate('studentId', 'name registerNo email') // Populate student details
                               .sort({ date: -1 });

    console.log(`[API] Fetched ${queries.length} queries for student ${studentId}`); // Log number of queries fetched
    // Log any queries where studentId failed to populate
    queries.forEach(query => {
      if (!query.studentId) {
        console.warn(`[API] Query ${query._id} has a studentId that could not be populated.`);
      }
    });

    return new Response(JSON.stringify({ success: true, data: queries }), { status: 200 });
  } catch (error) {
    console.error("[API] Error fetching student queries:", error); // Log the full error object
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
