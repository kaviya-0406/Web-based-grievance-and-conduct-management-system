import dbConnect from '../../../../../lib/dbConnect';
import Counsellor from '../../../../../models/Counsellor';
import HOD from '../../../../../models/HOD';

export async function GET(req) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const hodId = searchParams.get('hodId');

    if (!hodId) {
      return new Response(JSON.stringify({ success: false, message: 'HOD ID is required' }), { status: 400 });
    }

    const hod = await HOD.findById(hodId);
    if (!hod) {
      return new Response(JSON.stringify({ success: false, message: 'HOD not found' }), { status: 404 });
    }

    const counsellors = await Counsellor.find({ 
      isApproved: true,
      department: hod.department
    });
    
    return new Response(JSON.stringify({ success: true, counsellors }), { status: 200 });
  } catch (error) {
    console.error("Error fetching approved counsellors:", error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: 'Failed to fetch approved counsellor requests.' }), { status: 500 });
  }
}
