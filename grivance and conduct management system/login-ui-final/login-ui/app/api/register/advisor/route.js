import dbConnect from '../../../../lib/dbConnect';
import ClassAdvisor from '../../../../models/ClassAdvisor';

export async function POST(req) {
  await dbConnect();

  try {
    const body = await req.json();
    const classAdvisor = await ClassAdvisor.create(body);
    return new Response(JSON.stringify({ success: true, data: classAdvisor }), { status: 201 });
  } catch (error) {
    if (error.code === 11000) { // Duplicate key error (e.g., email already exists)
      return new Response(JSON.stringify({ success: false, message: "Email already registered." }), { status: 400 });
    }
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 400 });
  }
}
