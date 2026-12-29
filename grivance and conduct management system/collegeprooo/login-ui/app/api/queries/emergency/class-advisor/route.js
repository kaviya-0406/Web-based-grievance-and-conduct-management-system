import dbConnect from '../../../../../lib/dbConnect';
import Query from '../../../../../models/Query';
import Student from '../../../../../models/Student';
import mongoose from 'mongoose';

// Added a comment to trigger re-compilation

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const classAdvisorId = searchParams.get('classAdvisorId');

  if (!classAdvisorId || !mongoose.Types.ObjectId.isValid(classAdvisorId)) {
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Class Advisor ID." }), { status: 400 });
  }

  try {
    // Find students associated with this classAdvisorId
    const students = await Student.find({ classAdvisor: classAdvisorId }).select('_id');
    const studentIds = students.map(student => student._id);

    if (studentIds.length === 0) {
      return new Response(JSON.stringify({ success: true, data: [] }), { status: 200 });
    }

    // Find emergency queries from these students that are also sent to the Class Advisor
    const emergencyQueries = await Query.find({
      studentId: { $in: studentIds },
      category: 'Emergency',
      emergencyRecipient: { $in: ['Class Advisor'] }
    })
      .populate({ path: 'studentId', select: 'name registerNo' })
      .sort({ date: -1 });

    return new Response(JSON.stringify({ success: true, data: emergencyQueries }), { status: 200 });
  } catch (error) {
    console.error("Error fetching emergency queries for Class Advisor:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
