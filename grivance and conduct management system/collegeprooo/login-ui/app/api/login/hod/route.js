// import dbConnect from '../../../lib/dbConnect';
// import HOD from '../../../models/HOD'; // Assuming you have an HOD model
// import bcrypt from 'bcryptjs';

// export async function POST(req) {
//   await dbConnect();

//   try {
//     const { email, password } = await req.json();

//     if (!email || !password) {
//       return new Response(JSON.stringify({ success: false, message: 'Please enter all fields.' }), { status: 400 });
//     }

//     const hod = await HOD.findOne({ email });
//     if (!hod) {
//       return new Response(JSON.stringify({ success: false, message: 'Invalid credentials.' }), { status: 400 });
//     }

//     const isMatch = await bcrypt.compare(password, hod.password);
//     if (!isMatch) {
//       return new Response(JSON.stringify({ success: false, message: 'Invalid credentials.' }), { status: 400 });
//     }

//     return new Response(JSON.stringify({ success: true, message: 'Logged in successfully', hodId: hod._id, name: hod.name }), { status: 200 });
//   } catch (error) {
//     console.error("HOD login error:", error);
//     return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
//   }
// }


import dbConnect from '../../../lib/dbConnect';
import HOD from '../../../models/HOD'; // Assuming you have an HOD model

export async function POST(req) {
  await dbConnect();

  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return new Response(JSON.stringify({ success: false, message: 'Please enter all fields.' }), { status: 400 });
    }

    const hod = await HOD.findOne({ email });
    if (!hod) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid credentials.' }), { status: 400 });
    }

    // Plain text password comparison
    if (password !== hod.password) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid credentials.' }), { status: 400 });
    }

    return new Response(JSON.stringify({ success: true, message: 'Logged in successfully', hodId: hod._id, name: hod.name }), { status: 200 });
  } catch (error) {
    console.error("HOD login error:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}