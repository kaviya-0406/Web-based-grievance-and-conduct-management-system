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
    const students = await Student.find({ classAdvisor: classAdvisorId, isApproved: false })
                                    .populate('classAdvisor', 'name') // Populate classAdvisor with just the name
                                    .select('-password');
    return new Response(JSON.stringify({ success: true, data: students }), { status: 200 });
  } catch (error) {
    console.error("Error fetching pending students for Class Advisor:", error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
