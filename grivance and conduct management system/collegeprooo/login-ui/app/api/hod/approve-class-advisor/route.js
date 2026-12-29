import dbConnect from '../../../../../lib/dbConnect';
import ClassAdvisor from '../../../../../models/ClassAdvisor';
import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs'; // Removed bcrypt for consistency
// import emailjs from 'emailjs-com'; // Removed EmailJS from API

// Function to generate a random password
const generateRandomPassword = (length = 10) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

export async function POST(req) {
  await dbConnect();

  // EmailJS initialization removed from API

  try {
    const { classAdvisorId, isApproved } = await req.json();

    if (!classAdvisorId || typeof isApproved === 'undefined') {
      return new Response(
        JSON.stringify({ success: false, message: 'Class Advisor ID and approval status are required.' }),
        { status: 400 }
      );
    }

    if (!mongoose.Types.ObjectId.isValid(classAdvisorId)) {
      return new Response(
        JSON.stringify({ success: false, message: 'Invalid Class Advisor ID.' }),
        { status: 400 }
      );
    }

    if (isApproved) {
      // 1️⃣ Get class advisor first
      const classAdvisor = await ClassAdvisor.findById(classAdvisorId);
      if (!classAdvisor) {
        return new Response(JSON.stringify({ success: false, message: 'Class Advisor not found.' }), { status: 404 });
      }

      // 2️⃣ Generate password
      const newPassword = generateRandomPassword();
      // No hashing, storing as plaintext for consistency
      // const salt = await bcrypt.genSalt(10);
      // const hashedPassword = await bcrypt.hash(newPassword, salt);
      
      // 3️⃣ Update DB
      classAdvisor.password = newPassword;
      classAdvisor.isApprovedByHOD = true;
      await classAdvisor.save();

      return new Response(
        JSON.stringify({
          success: true,
          message: 'Class Advisor approved successfully. Password generated.',
          data: classAdvisor, // Return updated classAdvisor data
          generatedPassword: newPassword, // Return generated password to frontend for email sending
        }),
        { status: 200 }
      );
    } else {
      // Reject Class Advisor
      const classAdvisor = await ClassAdvisor.findByIdAndDelete(classAdvisorId);
      if (!classAdvisor) {
        return new Response(JSON.stringify({ success: false, message: 'Class Advisor not found.' }), { status: 404 });
      }
      return new Response(
        JSON.stringify({ success: true, message: 'Class Advisor request rejected and deleted successfully.' }),
        { status: 200 }
      );
    }
  } catch (error) {
    console.error("Error updating Class Advisor approval status:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}