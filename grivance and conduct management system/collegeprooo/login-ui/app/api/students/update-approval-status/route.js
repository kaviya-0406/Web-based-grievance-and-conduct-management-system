import dbConnect from '../../../../lib/dbConnect';
import Student from '../../../../models/Student';
import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs'; // Import bcryptjs

// Helper function to generate a random password
const generateRandomPassword = (length = 10) => {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    password += charset[randomIndex];
  }
  return password;
};

export async function POST(req) {
  await dbConnect();

  try {
    const { studentId, isApproved } = await req.json();

    if (!studentId || typeof isApproved === 'undefined') {
      return new Response(JSON.stringify({ success: false, message: 'Student ID and approval status are required.' }), { status: 400 });
    }

    if (!mongoose.Types.ObjectId.isValid(studentId)) {
      return new Response(JSON.stringify({ success: false, message: 'Invalid Student ID.' }), { status: 400 });
    }

    let updateData = { isApproved };
    let student = null;
    let generatedPassword = null;

    if (isApproved) {
      generatedPassword = generateRandomPassword();
      // const salt = await bcrypt.genSalt(10);
      // const hashedPassword = await bcrypt.hash(generatedPassword, salt);
      const hashedPassword = generatedPassword; // Store as plaintext
      updateData.password = hashedPassword;

      student = await Student.findByIdAndUpdate(
        studentId,
        updateData,
        { new: true, runValidators: true }
      ).select('+name +email'); // Explicitly select name and email for email sending

      if (!student) {
        return new Response(JSON.stringify({ success: false, message: 'Student not found.' }), { status: 404 });
      }

      // Removed EmailJS backend sending logic here

    } else {
      // If unapproving, remove password for security (optional, but good practice)
      updateData.password = undefined; // This will remove the field from the document
      student = await Student.findByIdAndUpdate(
        studentId,
        updateData,
        { new: true, runValidators: true }
      );

      if (!student) {
        return new Response(JSON.stringify({ success: false, message: 'Student not found.' }), { status: 404 });
      }
    }

    return new Response(JSON.stringify({ success: true, message: 'Student approval status updated successfully.', data: student, generatedPassword: generatedPassword }), { status: 200 }); // Return generatedPassword
  } catch (error) {
    console.error("Error updating student approval status or sending email:", error);
    return new Response(JSON.stringify({ success: false, message: error.message }), { status: 500 });
  }
}
