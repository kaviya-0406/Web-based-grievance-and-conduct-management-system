import dbConnect from '../../../../../lib/dbConnect';
import Query from '../../../../../models/Query';
import mongoose from 'mongoose';

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const counsellorId = searchParams.get('counsellorId');

  if (!counsellorId || !mongoose.Types.ObjectId.isValid(counsellorId)) {
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Counsellor ID." }), { status: 400 });
  }

  try {
    // Find emergency queries where 'Counsellor' is in the emergencyRecipient array
    const emergencyQueries = await Query.find({
      emergencyRecipient: { $in: ['Counsellor'] },
      category: 'Emergency'
    })
      .populate({ path: 'studentId', select: 'name registerNo email' })
      .sort({ date: -1 });

    return new Response(JSON.stringify({ success: true, data: emergencyQueries }), { status: 200 });
  } catch (error) {
    console.error("Error fetching emergency queries for Counsellor:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
