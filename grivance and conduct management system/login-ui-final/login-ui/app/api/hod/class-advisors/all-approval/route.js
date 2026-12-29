import dbConnect from '../../../../../lib/dbConnect';
import ClassAdvisor from '../../../../../models/ClassAdvisor';
import mongoose from 'mongoose';

export async function GET(req) {
  await dbConnect();

  try {
    const classAdvisors = await ClassAdvisor.find({}).select('-password'); // Fetch all Class Advisors
    console.log(`[GET /api/hod/class-advisors/all-approval] Found ${classAdvisors.length} Class Advisors.`);

    return new Response(JSON.stringify({ success: true, data: classAdvisors }), { status: 200 });
  } catch (error) {
    console.error('Error fetching all Class Advisors:', error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
