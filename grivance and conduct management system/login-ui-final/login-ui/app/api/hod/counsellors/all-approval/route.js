import dbConnect from '../../../../../lib/dbConnect';
import Counsellor from '../../../../../models/Counsellor';
import mongoose from 'mongoose';

export async function GET(req) {
  await dbConnect();

  try {
    const counsellors = await Counsellor.find({}).select('-password'); // Fetch all Counsellors
    console.log(`[GET /api/hod/counsellors/all-approval] Found ${counsellors.length} Counsellors.`);

    return new Response(JSON.stringify({ success: true, data: counsellors }), { status: 200 });
  } catch (error) {
    console.error('Error fetching all Counsellors:', error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
