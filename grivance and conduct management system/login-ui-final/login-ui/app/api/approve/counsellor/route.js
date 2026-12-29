import dbConnect from '../../../../lib/dbConnect';
import Counsellor from '../../../../models/Counsellor';
import crypto from 'crypto';

// Function to generate a random password
const generateRandomPassword = () => {
  return crypto.randomBytes(8).toString('hex'); // 16 characters long
};

export async function POST(req) {
  await dbConnect();

  const { counsellorId, approvedByHODId } = await req.json();

  try {
    const counsellor = await Counsellor.findById(counsellorId);

    if (!counsellor) {
      return new Response(JSON.stringify({ success: false, message: 'Counsellor not found.' }), { status: 404 });
    }

    if (counsellor.isApproved) {
      return new Response(JSON.stringify({ success: false, message: 'Counsellor already approved.' }), { status: 400 });
    }

    // Generate password
    const generatedPassword = generateRandomPassword();
    const hashedPassword = generatedPassword; // Store as plaintext

    counsellor.password = hashedPassword;
    counsellor.isApproved = true;
    // You might want to store approvedByHODId here if needed
    await counsellor.save();

    // TODO: Implement email sending to the counsellor with generatedPassword
    console.log(`Email to ${counsellor.email} with password: ${generatedPassword}`);

    return new Response(JSON.stringify({ success: true, message: 'Counsellor approved successfully.', counsellorEmail: counsellor.email }), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
