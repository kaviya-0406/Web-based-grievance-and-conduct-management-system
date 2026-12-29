import dbConnect from '../../../../../lib/dbConnect';
import ClassAdvisor from '../../../../models/ClassAdvisor';

export async function GET(req) {
  await dbConnect();

  try {
    const pendingClassAdvisors = await ClassAdvisor.find({ isApprovedByHOD: false }).select('-password');
    return new Response(JSON.stringify({ success: true, data: pendingClassAdvisors }), { status: 200 });
  } catch (error) {
    console.error("Error fetching pending Class Advisors:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
