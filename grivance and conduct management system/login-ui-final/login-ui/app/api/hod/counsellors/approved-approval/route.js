
import dbConnect from '../../../../../lib/dbConnect';
import Counsellor from '../../../../../models/Counsellor';

export async function GET() {
  await dbConnect();

  try {
    const counsellors = await Counsellor.find({ isApproved: true });
    return new Response(JSON.stringify({ success: true, counsellors }), { status: 200 });
  } catch (error) {
    console.error("Error fetching approved counsellors:", error.message, error.stack);
    return new Response(JSON.stringify({ success: false, message: 'Failed to fetch approved counsellor requests.' }), { status: 500 });
  }
}
