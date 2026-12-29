import dbConnect from '../../../../lib/dbConnect';
import ClassAdvisor from '../../../../models/ClassAdvisor';
import crypto from 'crypto';

// Function to generate a random password
const generateRandomPassword = () => {
  return crypto.randomBytes(8).toString('hex'); // 16 characters long
};

export async function POST(req) {
  await dbConnect();

  const { advisorId, approvedByHODId } = await req.json();

  try {
    const advisor = await ClassAdvisor.findById(advisorId);

    if (!advisor) {
      return new Response(
        JSON.stringify({ success: false, message: 'Class Advisor not found.' }),
        { status: 404 }
      );
    }

    if (advisor.isApprovedByHOD) {
      return new Response(
        JSON.stringify({ success: false, message: 'Class Advisor already approved.' }),
        { status: 400 }
      );
    }

    // Generate password
    const generatedPassword = generateRandomPassword();
    const hashedPassword = generatedPassword; // Store as plaintext

    advisor.password = hashedPassword;
    advisor.isApprovedByHOD = true;
    advisor.approvedByHOD = approvedByHODId; // Optional tracking

    await advisor.save();

    // TODO: Replace with real email sending
    console.log(`📧 Email to ${advisor.email} with password: ${generatedPassword}`);

    return new Response(
      JSON.stringify({
        success: true,
        message: 'Class Advisor approved successfully.',
        advisorEmail: advisor.email,
        generatedPassword, // ⚠️ return only for debugging, remove in production
      }),
      { status: 200 }
    );
  } catch (error) {
    return new Response(
      JSON.stringify({ success: false, message: error.message }),
      { status: 500 }
    );
  }
}
