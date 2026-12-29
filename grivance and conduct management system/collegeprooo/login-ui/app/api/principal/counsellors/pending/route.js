import dbConnect from '../../../../../lib/dbConnect';
import Counsellor from '../../../../../models/Counsellor';

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const department = searchParams.get('department');

    let filter = { isApproved: false };

    if (department && department !== 'All') {
      filter.department = department;
    }

    const counsellors = await Counsellor.find(filter).select('-password');

    return new Response(JSON.stringify({ success: true, data: counsellors }), { status: 200 });
  } catch (error) {
    console.error("Error fetching principal pending counsellors:", error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'Internal Server Error' }), { status: 500 });
  }
}
