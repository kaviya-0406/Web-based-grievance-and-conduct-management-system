import dbConnect from '../../../../../lib/dbConnect';
import Student from '../../../../../models/Student';
import ClassAdvisor from '../../../../../models/ClassAdvisor'; // Import ClassAdvisor model
import mongoose from 'mongoose';

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const classAdvisorId = searchParams.get('classAdvisorId');

  console.log('[API /class-advisor/students/all] Received classAdvisorId:', classAdvisorId);

  if (!classAdvisorId || !mongoose.Types.ObjectId.isValid(classAdvisorId)) {
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Class Advisor ID." }), { status: 400 });
  }

  try {
    const students = await Student.find({ classAdvisor: classAdvisorId })
                                    .populate('classAdvisor', 'name') // Populate classAdvisor with just the name
                                    .select('-password');
    console.log(`[API /class-advisor/students/all] Found ${students.length} students for Class Advisor ID: ${classAdvisorId}`);

    return new Response(JSON.stringify({ success: true, data: students }), { status: 200 });
  } catch (error) {
    console.error('Error fetching all students for class advisor:', error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
