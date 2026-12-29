import dbConnect from '../../../../../lib/dbConnect';
import Grievance from '../../../../../models/Grievance';
import Student from '../../../../../models/Student'; // To find studentId by name and regno
import Counsellor from '../../../../../models/Counsellor'; // To validate counsellorId
import { promises as fs } from 'fs';
import path from 'path';

export async function POST(req) {
  await dbConnect();

  try {
    console.log('[API] Received grievance upload request.');
    const formData = await req.formData();

    const name = formData.get('name');
    const regno = formData.get('regno');
    const year = formData.get('year');
    const category = formData.get('category');
    const activity = formData.get('activity');
    const description = formData.get('description');
    const document = formData.get('document');
    const counsellorId = formData.get('counsellorId'); // Assuming counsellorId is passed from frontend

    console.log('[API] Extracted form data:', { name, regno, year, category, activity, description, document: document ? document.name : 'no file', counsellorId });

    // Basic validation
    if (!name || !regno || !year || !category || !activity || !description || !counsellorId) {
      console.log('[API] Missing required fields.');
      return new Response(JSON.stringify({ success: false, message: 'Please provide all required fields.' }), { status: 400 });
    }

    // Find student by name and regno
    const student = await Student.findOne({ name, registerNo: regno });
    if (!student) {
      console.log('[API] Student not found:', { name, regno });
      return new Response(JSON.stringify({ success: false, message: 'Student not found with the provided name and registration number.' }), { status: 400 });
    }
    
    // Validate counsellorId
    const counsellor = await Counsellor.findById(counsellorId);
    if (!counsellor) {
      console.log('[API] Counsellor not found:', { counsellorId });
      return new Response(JSON.stringify({ success: false, message: 'Invalid Counsellor ID.' }), { status: 400 });
    }

    let documentPath = null;
    if (document && document.size > 0) {
      // Validate file type to be PDF
      if (document.type !== 'application/pdf') {
        console.log('[API] Invalid file type. Only PDF allowed.');
        return new Response(JSON.stringify({ success: false, message: 'Only PDF files are allowed for upload.' }), { status: 400 });
      }

      const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadsDir, { recursive: true });

      const uniqueFileName = `${Date.now()}-${document.name}`;
      const filePath = path.join(uploadsDir, uniqueFileName);
      const buffer = Buffer.from(await document.arrayBuffer());
      await fs.writeFile(filePath, buffer);
      documentPath = `/uploads/${uniqueFileName}`;
      console.log('[API] Document uploaded to:', documentPath);
    }

    const newGrievance = await Grievance.create({
      studentId: student._id,
      counsellorId,
      name: name, // Save name from form
      regno: regno, // Save regno from form
      year: year, // Save year from form
      category: category, // Save category from form
      activity: activity, // Save activity from form
      description,
      documentPath,
    });

    console.log('[API] Grievance created successfully:', newGrievance._id);
    return new Response(JSON.stringify({ success: true, message: 'Grievance uploaded successfully.', data: newGrievance }), { status: 201 });

  } catch (error) {
    console.error('[API] Error uploading grievance:', error);
    return new Response(JSON.stringify({ success: false, message: error.message || 'An unexpected error occurred.' }), { status: 500 });
  }
}
