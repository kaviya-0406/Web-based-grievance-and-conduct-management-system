import dbConnect from '../../../../lib/dbConnect';
import Query from '../../../../models/Query';
import mongoose from 'mongoose';

export async function POST(req) {
  await dbConnect();

  try {
    const { queryId, status } = await req.json();

    if (!queryId || !status) {
      return new Response(JSON.stringify({ success: false, message: 'Query ID and status are required.' }), { status: 400 });
    }

    if (!mongoose.Types.ObjectId.isValid(queryId)) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid Query ID format.' }), { status: 400 });
    }

    const validStatuses = ['Pending', 'Resolved', 'In Progress'];
    if (!validStatuses.includes(status)) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid status provided.' }), { status: 400 });
    }

    const updatedQuery = await Query.findByIdAndUpdate(
      queryId,
      { status },
      { new: true, runValidators: true }
    );

    if (!updatedQuery) {
      return new Response(JSON.stringify({ success: false, message: 'Query not found.' }), { status: 404 });
    }

    return new Response(JSON.stringify({ success: true, data: updatedQuery }), { status: 200 });
  } catch (error) {
    console.error("Error updating query status:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
