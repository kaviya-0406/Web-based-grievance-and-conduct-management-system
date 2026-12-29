import dbConnect from '../../../../lib/dbConnect';
import ClassAdvisor from '../../../../models/ClassAdvisor';
import mongoose from 'mongoose';

export async function GET(req, context) {
  await dbConnect();

  console.log('API /class-advisor/[id] - context object:', context); // Keep for debugging context structure
  const pathname = new URL(req.url).pathname;
  const id = pathname.split('/').pop(); // Extracts the ID from the end of the URL path

  // Validate if the ID is a valid MongoDB ObjectId
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return new Response(JSON.stringify({ success: false, message: "Invalid Class Advisor ID format." }), { status: 400 });
  }

  try {
    const classAdvisor = await ClassAdvisor.findById(id).select('-password'); // Exclude password field

    if (!classAdvisor) {
      return new Response(JSON.stringify({ success: false, message: "Class Advisor not found." }), { status: 404 });
    }

    return new Response(JSON.stringify({ success: true, data: classAdvisor }), { status: 200 });
  } catch (error) {
    console.error("Error fetching Class Advisor details:", error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
