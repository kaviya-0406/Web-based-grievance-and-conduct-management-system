import dbConnect from '../../../../../lib/dbConnect';
import ClassAdvisor from '../../../../../models/ClassAdvisor';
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

    const classAdvisors = await ClassAdvisor.find({ 
      isApprovedByHOD: true,
      department: hod.department
    }).select('-password');
    
    return new Response(JSON.stringify({ success: true, data: classAdvisors }), { status: 200 });
  } catch (error) {
    console.error("Error fetching approved Class Advisors:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
