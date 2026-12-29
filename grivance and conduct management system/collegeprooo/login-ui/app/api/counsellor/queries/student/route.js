import dbConnect from '../../../../../lib/dbConnect';
import Query from '../../../../../models/Query';
import Student from '../../../../../models/Student';

export async function GET(req) {
  await dbConnect();

  try {
    // Fetch non-emergency queries where 'Counsellor' is in the emergencyRecipient array
    const studentQueries = await Query.find({
      status: { $in: ['Pending', 'In Progress'] }, // Counsellors should see pending or in progress queries
      category: { $ne: 'Emergency' }, // Exclude emergency queries (these are handled separately)
      emergencyRecipient: { $in: ['Counsellor'] } // Only show queries explicitly sent to or escalated to a Counsellor
    })
    .populate('studentId', 'name registerNo email') // Populate student details
    .sort({ date: -1 }); // Sort by most recent

    // Log any queries where studentId failed to populate
    studentQueries.forEach(query => {
      if (!query.studentId) {
        console.warn(`Query ${query._id} has a studentId that could not be populated.`);
      }
    });

    return new Response(JSON.stringify({ success: true, data: studentQueries }), { status: 200 });
  } catch (error) {
    console.error("Error fetching student queries for Counsellor:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
