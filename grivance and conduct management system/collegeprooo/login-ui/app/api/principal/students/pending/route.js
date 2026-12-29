import dbConnect from '../../../../../lib/dbConnect';
import Student from '../../../../../models/Student';

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const department = searchParams.get('department');

    let filter = { isApproved: false };

    if (department && department !== 'All') {
      filter.department = department;
    }

    const students = await Student.find(filter).select('-password');

    return new Response(JSON.stringify({ success: true, data: students }), { status: 200 });
  } catch (error) {
    console.error("Error fetching principal pending students:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
