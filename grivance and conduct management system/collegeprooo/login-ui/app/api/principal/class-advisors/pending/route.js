import dbConnect from '../../../../../lib/dbConnect';
import ClassAdvisor from '../../../../../models/ClassAdvisor';

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const department = searchParams.get('department');

    let filter = { isApprovedByHOD: false };

    if (department && department !== 'All') {
      filter.department = department;
    }

    const classAdvisors = await ClassAdvisor.find(filter).select('-password');

    return new Response(JSON.stringify({ success: true, data: classAdvisors }), { status: 200 });
  } catch (error) {
    console.error("Error fetching principal pending class advisors:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
