import dbConnect from '@/lib/dbConnect';
import Query from '@/models/Query';
import Student from '@/models/Student';
import Counsellor from '@/models/Counsellor';
import ClassAdvisor from '@/models/ClassAdvisor';

export async function GET(req) {
  await dbConnect();

  try {
    const emergencyQueries = await Query.find({ isEmergency: true })
      .populate('studentId', 'name email')
      .sort({ createdAt: -1 });

    console.log(`[API /hod/queries/emergency] Fetched ${emergencyQueries.length} emergency queries.`);

    return new Response(JSON.stringify({ success: true, data: emergencyQueries }), { status: 200 });
  } catch (error) {
    console.error('Error fetching emergency queries for HOD:', error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
