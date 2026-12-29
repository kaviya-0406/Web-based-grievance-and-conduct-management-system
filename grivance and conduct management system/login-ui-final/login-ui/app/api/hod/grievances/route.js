import dbConnect from '../../../../../lib/dbConnect';
import Grievance from '../../../../../models/Grievance';
import Student from '../../../../../models/Student'; // Required for population
import Counsellor from '../../../../../models/Counsellor'; // Required for population

export async function GET(req) {
  await dbConnect();

  try {
    // Fetch all grievances and populate student and counsellor details
    const grievances = await Grievance.find({})
      .populate('studentId', 'name registerNo') // Populate student's name and registration number
      .populate('counsellorId', 'name') // Populate counsellor's name
      .select('+filePath') // Explicitly include filePath field if it was set to select: false in schema
      .sort({ createdAt: -1 }); // Sort by most recent

    console.log(`[API /hod/grievances] Fetched ${grievances.length} grievances.`);

    return new Response(JSON.stringify({ success: true, data: grievances }), { status: 200 });
  } catch (error) {
    console.error('Error fetching grievances for HOD:', error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
