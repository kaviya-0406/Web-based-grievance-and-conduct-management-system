
import dbConnect from '../../../../../lib/dbConnect';
import Counsellor from '../../../../../models/Counsellor';
// import bcrypt from 'bcryptjs'; // Removed bcrypt as per user request
// import crypto from 'crypto'; // Removed crypto as generated password is now passed from frontend

// const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
// const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
// const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export async function POST(req) {
  await dbConnect();

  // Temporary console logs to check env variables
  // console.log('EMAILJS_SERVICE_ID:', EMAILJS_SERVICE_ID);
  // console.log('EMAILJS_TEMPLATE_ID:', EMAILJS_TEMPLATE_ID);
  // console.log('EMAILJS_PUBLIC_KEY:', EMAILJS_PUBLIC_KEY);

  try {
    const { counsellorId, approved, password } = await req.json();

    const counsellor = await Counsellor.findById(counsellorId);

    if (!counsellor) {
      return new Response(JSON.stringify({ success: false, message: 'Counsellor not found.' }), { status: 404 });
    }

    if (approved) {
      if (!password) {
        return new Response(JSON.stringify({ success: false, message: 'Password is required for approval.' }), { status: 400 });
      }
      // const hashedPassword = await bcrypt.hash(password, 10); // Hashing removed as per user request

      counsellor.password = password; // Storing plain text password as per user request
      counsellor.isApproved = true;
      await counsellor.save();

      console.log(`Counsellor ${counsellor.email} approved.`); // Log for debugging
      return new Response(JSON.stringify({ success: true, message: 'Counsellor approved and password set.' }), { status: 200 });

    } else {
      // Reject counsellor
      counsellor.isApproved = false;
      counsellor.password = undefined; // Clear password on rejection
      await counsellor.save();

      return new Response(JSON.stringify({ success: true, message: 'Counsellor rejected.' }), { status: 200 });
    }
  } catch (error) {
    console.error("Error in counsellor approval/rejection:", error);
    return new Response(JSON.stringify({ success: false, message: 'Internal server error.' }), { status: 500 });
  }
}
