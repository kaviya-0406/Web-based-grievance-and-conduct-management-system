import dbConnect from '../../../../lib/dbConnect';
import Student from '../../../../models/Student';
import mongoose from 'mongoose';

export async function GET(req, context) {
  await dbConnect();

  const { params } = context;
  const { id } = await params; // Await params here

  // Validate if the ID is a valid MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return new Response(JSON.stringify({ success: false, message: "Invalid Student ID format." }), { status: 400 });
  }

  try {
    const student = await Student.findById(id).populate('classAdvisor', 'name'); // Populate classAdvisor with just the name
    console.log('API Student/[id] - Fetched student data:', student); // ADDED THIS LOG

    if (!student) {
      return new Response(JSON.stringify({ success: false, message: "Student not found." }), { status: 404 });
    }

    return new Response(JSON.stringify({ success: true, data: student }), { status: 200 });
  } catch (error) {
    console.error("Error fetching student details:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
