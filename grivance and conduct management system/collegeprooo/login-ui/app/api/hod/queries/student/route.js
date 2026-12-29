import dbConnect from '../../../../../lib/dbConnect';
import Query from '../../../../../models/Query';
import Student from '../../../../../models/Student'; // Import Student model for population

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const statusFilter = searchParams.get('status'); // Get status filter from query params

  let queryConditions = {};

  if (statusFilter) {
    queryConditions.status = statusFilter;
  }

  try {
    const queries = await Query.find(queryConditions)
                                .populate('studentId', 'name email') // Populate student name and email
                                .sort({ createdAt: -1 }); // Sort by most recent

    console.log(`[API /hod/queries/student] Fetched ${queries.length} queries for status: ${statusFilter || 'all'}.`);

    return new Response(JSON.stringify({ success: true, data: queries }), { status: 200 });
  } catch (error) {
    console.error('Error fetching student queries for HOD:', error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
