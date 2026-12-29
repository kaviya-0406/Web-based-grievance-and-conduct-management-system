import dbConnect from '../../../../lib/dbConnect';
import Student from '../../../../models/Student';

export async function GET(req) {
  await dbConnect();

  try {
    const students = await Student.find({ isApproved: true }).select('-password'); // Fetch approved students, exclude password, all other fields included by default
    return new Response(JSON.stringify({ success: true, data: students }), { status: 200 });
  } catch (error) {
    console.error("Error fetching approved students:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
