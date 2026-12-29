import dbConnect from '../../../../lib/dbConnect';
import ClassAdvisor from '../../../../models/ClassAdvisor';

export async function POST(req) {
  await dbConnect();

  try {
    const { classAdvisorId } = await req.json();

    if (!classAdvisorId) {
      return new Response(JSON.stringify({ success: false, message: "Class Advisor ID is required." }), { status: 400 });
    }

    const classAdvisor = await ClassAdvisor.findById(classAdvisorId);
    if (!classAdvisor) {
      return new Response(JSON.stringify({ success: false, message: "Class Advisor not found." }), { status: 404 });
    }

    // Optionally, if an approved CA is rejected, you might want to clear their password
    // and set isApprovedByHOD to false. For initial rejection, it's already false.
    classAdvisor.isApprovedByHOD = false;
    classAdvisor.password = undefined; // Clear password if it was set
    await classAdvisor.save();

    return new Response(JSON.stringify({ success: true, message: "Class Advisor rejected successfully." }), { status: 200 });
  } catch (error) {
    console.error("Error rejecting Class Advisor:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
