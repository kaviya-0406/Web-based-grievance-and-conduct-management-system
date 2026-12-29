import dbConnect from '../../../../lib/dbConnect';
import ClassAdvisor from '../../../../models/ClassAdvisor';

export async function GET(req) {
  await dbConnect();

  try {
    const classAdvisors = await ClassAdvisor.find({ isApprovedByHOD: false }).select('-password'); // Exclude password
    return new Response(JSON.stringify({ success: true, data: classAdvisors }), { status: 200 });
  } catch (error) {
    console.error("Error fetching pending class advisors:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
