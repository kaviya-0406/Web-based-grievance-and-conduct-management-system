import dbConnect from '@/lib/dbConnect';
import Grievance from '@/models/Grievance';
import Student from '@/models/Student'; // For population
import mongoose from 'mongoose';

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const counsellorId = searchParams.get('counsellorId');

  console.log(`[API] Received request for uploaded grievances for counsellorId: ${counsellorId}`);

  if (!counsellorId || !mongoose.Types.ObjectId.isValid(counsellorId)) {
    console.log(`[API] Invalid or missing Counsellor ID: ${counsellorId}`);
    return new Response(JSON.stringify({ success: false, message: "Invalid or missing Counsellor ID." }), { status: 400 });
  }

  try {
    const uploadedGrievances = await Grievance.find({ counsellorId: counsellorId })
                                                .populate('studentId', 'name registerNo email') // Populate student details
                                                .sort({ createdAt: -1 }); // Sort by most recent

    console.log(`[API] Fetched ${uploadedGrievances.length} grievances for counsellor ${counsellorId}`);
    uploadedGrievances.forEach(grievance => {
      if (!grievance.studentId) {
        console.warn(`[API] Grievance ${grievance._id} has a studentId that could not be populated.`);
      }
    });

    return new Response(JSON.stringify({ success: true, data: uploadedGrievances }), { status: 200 });
  } catch (error) {
    console.error('[API] Error fetching uploaded grievances:', error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'An unexpected error occurred.' }), { status: 500 });
  }
}
