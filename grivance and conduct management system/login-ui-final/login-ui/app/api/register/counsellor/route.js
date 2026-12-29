import dbConnect from '../../../../lib/dbConnect';
import Counsellor from '../../../../models/Counsellor';

export async function POST(req) {
  await dbConnect();

  try {
    const { name, email, hod, year, dob, department, gender, mobileNumber } = await req.json();

    if (!name || !email || !hod || !year || !dob || !department || !gender || !mobileNumber) {
      return new Response(JSON.stringify({ success: false, message: 'Please provide all required fields.' }), { status: 400 });
    }

    let existingCounsellor = await Counsellor.findOne({ email });
    if (existingCounsellor) {
      return new Response(JSON.stringify({ success: false, message: "Email already registered." }), { status: 400 });
    }

    const newCounsellor = await Counsellor.create({
      name,
      email,
      hod,
      year,
      dob,
      department,
      gender,
      mobileNumber,
      isApproved: false, // Explicitly set to false
    });
    return new Response(JSON.stringify({ success: true, data: newCounsellor, message: 'Counsellor registered successfully, awaiting approval.' }), { status: 201 });
  } catch (error) {
    if (error.code === 11000) { // Duplicate key error (e.g., email already exists)
      return new Response(JSON.stringify({ success: false, message: "Email already registered." }), { status: 400 });
    }
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 400 });
  }
}
