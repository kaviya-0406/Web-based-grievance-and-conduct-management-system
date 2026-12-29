import dbConnect from '../../../../lib/dbConnect';
import Query from '../../../../models/Query';
import mongoose from 'mongoose';

export async function POST(req) {
  await dbConnect();

  try {
    const { category, title, description, studentId, emergencyRecipient } = await req.json();

    // Basic validation
    if (!category || !title || !description || !studentId) {
      return new Response(JSON.stringify({ success: false, message: 'Missing required fields.' }), { status: 400 });
    }

    // Validate studentId format
    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid Student ID format.' }), { status: 400 });
    }

    const newQuery = await Query.create({
      category,
      title,
      description,
      studentId,
      emergencyRecipient: category === 'Emergency' ? emergencyRecipient : undefined,
    });

    return new Response(JSON.stringify({ success: true, data: newQuery }), { status: 201 });
  } catch (error) {
    console.error("Error adding query:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
