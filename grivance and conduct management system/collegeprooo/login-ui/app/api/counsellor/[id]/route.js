import dbConnect from '@/lib/dbConnect';
import Counsellor from '@/models/Counsellor';
import mongoose from 'mongoose';

export async function GET(req, { params }) {
  await dbConnect();

  const { id } = params; // Extract ID from dynamic route parameter

  console.log(`[API] Received request for counsellor profile with ID: ${id}`);

  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    console.log(`[API] Invalid or missing Counsellor ID: ${id}`);
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Counsellor ID." }), { status: 400 });
  }

  try {
    const counsellor = await Counsellor.findById(id);

    if (!counsellor) {
      console.log(`[API] Counsellor not found for ID: ${id}`);
      return new Response(JSON.stringify({ success: false, message: 'Counsellor not found.' }), { status: 404 });
    }

    console.log(`[API] Fetched counsellor profile for ID: ${id}`);
    return new Response(JSON.stringify({ success: true, data: counsellor }), { status: 200 });
  } catch (error) {
    console.error('[API] Error fetching counsellor profile:', error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'An unexpected error occurred.' }), { status: 500 });
  }
}
