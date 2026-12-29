import dbConnect from '../../../../../lib/dbConnect';
import Query from '../../../../../models/Query';
import Student from '../../../../../models/Student'; // We might need student details for population

export async function GET(req) {
  await dbConnect();

  try {
    // Find emergency queries where 'HOD' is in the emergencyRecipient array
    const emergencyQueries = await Query.find({ 
      emergencyRecipient: { $in: ['HOD'] }, 
      category: 'Emergency' 
    })
      .populate({ path: 'studentId', select: 'name registerNo' })
      .sort({ date: -1 });

    return new Response(JSON.stringify({ success: true, data: emergencyQueries }), { status: 200 });
  } catch (error) {
    console.error("Error fetching emergency queries for HOD:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
