import dbConnect from '../../../../../lib/dbConnect';
import Student from '../../../../../models/Student';
import mongoose from 'mongoose';
import ClassAdvisor from '../../../../../models/ClassAdvisor'; // Import ClassAdvisor model

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const classAdvisorId = searchParams.get('classAdvisorId');

  if (!classAdvisorId || !mongoose.Types.ObjectId.isValid(classAdvisorId)) {
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Class Advisor ID." }), { status: 400 });
  }

  try {
    const students = await Student.find({ classAdvisor: classAdvisorId, isApproved: true })
                                    .populate('classAdvisor', 'name') // Populate classAdvisor with just the name
                                    .select('-password');
    console.log(`[GET /api/class-advisor/students/approved] Found ${students.length} approved students for classAdvisorId: ${classAdvisorId}`);
    return new Response(JSON.stringify({ success: true, data: students }), { status: 200 });
  } catch (error) {
    console.error("Error fetching approved students for Class Advisor:", error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
